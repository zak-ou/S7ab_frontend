export async function simulateSubmission(email?: string): Promise<boolean> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return email?.toLowerCase() !== "erreur@example.test";
}
