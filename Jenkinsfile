pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'master', url: 'https://github.com/Pratheeksha-CP/test-api.git'
            }
        }

        stage('Check Tools') {
            steps {
                bat 'git --version'
                bat 'node -v'
                bat 'npm -v'
                bat 'podman --version'
            }
        }

        stage('Build Image') {
            steps {
                bat 'podman build -t test-api .'
            }
        }

        stage('Remove Old Container') {
            steps {
                bat 'podman rm -f test-api-container || exit /b 0'
            }
        }

        stage('Run Container') {
            steps {
                bat 'podman run -d -p 3000:3000 --name test-api-container test-api'
            }
        }

        stage('Test API') {
            steps {
                bat 'powershell -Command "Start-Sleep -Seconds 10"'
                bat 'curl http://localhost:3000/health'
            }
        }
    }
}