pipeline {
    agent any

    tools {
        nodejs 'node-22'
    }

    options {
        skipDefaultCheckout()
        disableConcurrentBuilds()
    }

    triggers {
        pollSCM('H/5 * * * *')
    }

    environment {
        NEXT_TELEMETRY_DISABLED = '1'
    }

    stages {
        stage('Checkout') {
            steps {
                deleteDir()
                checkout scm
            }
        }

        stage('Install') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'npm ci --no-audit --no-fund'
            }
        }

        stage('Lint and typecheck') {
            steps {
                sh 'npm run lint'
                sh 'npm run typecheck'
            }
        }

        stage('Test') {
            steps {
                sh 'node --experimental-strip-types --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=frontend-tests.xml tests/*.test.mjs'
            }
            post {
                always {
                    junit testResults: 'frontend-tests.xml',
                          allowEmptyResults: currentBuild.currentResult != 'SUCCESS'
                }
            }
        }

        stage('Build') {
            steps {
                sh 'NEXT_STANDALONE=1 npm run build'
                sh '''
                    mkdir -p .next/standalone/.next
                    cp -R .next/static .next/standalone/.next/
                    cp -R public .next/standalone/
                    tar -czf .next/s7hab-frontend.tar.gz -C .next/standalone .
                '''
            }
        }
    }

    post {
        success {
            archiveArtifacts artifacts: '.next/s7hab-frontend.tar.gz', fingerprint: true
        }
    }
}
