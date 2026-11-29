"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { removePhoto, uploadPhoto } from "../photo-actions";
import { listingPhoto, type ListingPhoto } from "../photos";
import { ListingImage } from "./ListingImage";

export function PhotoManager({ id, initial = [] }: { id: string; initial?: ListingPhoto[] }) {
  const [photos, setPhotos] = useState(initial);
  const [preview, setPreview] = useState<string>();
  const [pending, setPending] = useState(false);
  const [selected, setSelected] = useState<ListingPhoto>();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const busy = useRef(false);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  async function change(operation: () => Promise<void>) {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setMessage("");
    setError("");
    try { await operation(); }
    catch { setError("La réponse a été interrompue. Vérifiez vos photos avant de réessayer."); }
    finally { busy.current = false; setPending(false); }
  }

  return <section className="space-y-4" aria-label="Photos de l’annonce">
    <h2 className="text-xl font-semibold">Photos de l’annonce</h2>
    <p className="text-sm">La première photo sert de couverture.</p>
    {!!photos.length && <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo, index) => <li key={photo.id} className="space-y-2 overflow-hidden rounded-panel border border-border bg-white">
        <ListingImage image={listingPhoto(id, photo, `Photo ${index + 1} de votre annonce`)} />
        <div className="flex flex-wrap items-center justify-between gap-2 p-2">
          <span className="text-sm">{index === 0 ? "Couverture" : `Photo ${index + 1}`}</span>
          <Button variant="outline" size="sm" disabled={pending} aria-label={`Retirer la photo ${index + 1}`} onClick={() => { setError(""); setSelected(photo); }}>Retirer</Button>
        </div>
      </li>)}
    </ul>}
    <form ref={form} className="max-w-md space-y-3" onSubmit={event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      void change(async () => {
        const result = await uploadPhoto(id, data);
        if (!result.photo) { setError(result.error ?? "Échec de l’envoi."); return; }
        const photo = result.photo;
        setPhotos(current => [...current, photo].sort((a, b) => a.displayOrder - b.displayOrder));
        form.current?.reset();
        setPreview(undefined);
        setMessage("Photo ajoutée.");
      });
    }}>
      <Input name="file" label="Ajouter une photo" type="file" accept="image/jpeg,image/png" required disabled={pending}
        message="JPEG ou PNG · 5 Mio maximum par photo" onChange={event => {
          const file = event.currentTarget.files?.[0];
          setError("");
          setPreview(file && file.size <= 5 * 1024 * 1024 && /^image\/(jpeg|png)$/.test(file.type) ? URL.createObjectURL(file) : undefined);
        }} />
      {preview && <Image src={preview} alt="Aperçu de la photo sélectionnée" width={320} height={180} unoptimized className="aspect-video rounded-control object-cover" />}
      <Button type="submit" loading={pending && !selected}>Envoyer la photo</Button>
    </form>
    {message && <p role="status">{message}</p>}
    {error && !selected && <p role="alert" className="text-destructive">{error}</p>}
    <Modal title="Retirer cette photo ?" open={Boolean(selected)} onClose={() => { if (!pending) setSelected(undefined); }}>
      {error && <p role="alert" className="mb-3 text-destructive">{error}</p>}
      <Button variant="danger" loading={pending} onClick={() => {
        if (!selected) return;
        void change(async () => {
          const result = await removePhoto(id, selected.id);
          if (result.error) { setError(result.error); return; }
          setPhotos(current => current.filter(photo => photo.id !== selected.id));
          setSelected(undefined);
          setMessage("Photo retirée.");
        });
      }}>Confirmer le retrait</Button>
    </Modal>
  </section>;
}
