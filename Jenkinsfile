pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 20, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10'))
        disableConcurrentBuilds()
    }

    environment {
        APP_NAME  = 'cardforge'
        IMAGE_TAG = "${env.BUILD_NUMBER}"
        VENV      = '.venv'
    }

    stages {
        stage('Checkout') {
            steps { checkout scm }
        }

        stage('Setup Python') {
            steps {
                sh '''
                    python3 -m venv ${VENV}
                    . ${VENV}/bin/activate
                    pip install --upgrade pip
                    pip install -r backend/requirements.txt flake8 pytest
                '''
            }
        }

        stage('Lint') {
            parallel {
                stage('Backend (flake8)') {
                    steps {
                        sh '. ${VENV}/bin/activate && flake8 backend --max-line-length=100'
                    }
                }
                stage('Frontend') {
                    steps {
                        sh '''
                            node --check frontend/js/app.js
                            npx --yes htmlhint "frontend/pages/*.html"
                        '''
                    }
                }
            }
        }

        stage('Test') {
            steps {
                sh '''
                    docker rm -f cf-test-db || true
                    docker run -d --name cf-test-db -e POSTGRES_USER=test \
                        -e POSTGRES_PASSWORD=test -e POSTGRES_DB=test \
                        -p 55432:5432 postgres:16-alpine
                    for i in $(seq 1 30); do
                        docker exec cf-test-db pg_isready -U test && break
                        sleep 1
                    done
                    . ${VENV}/bin/activate
                    TEST_DATABASE_URL=postgresql://test:test@localhost:55432/test \
                        pytest backend -q --junitxml=test-results.xml
                '''
            }
            post {
                always {
                    sh 'docker rm -f cf-test-db || true'
                    junit allowEmptyResults: true, testResults: 'test-results.xml'
                }
            }
        }

        stage('Build Docker image') {
            steps {
                sh 'docker build -t ${APP_NAME}:${IMAGE_TAG} .'
            }
        }

        stage('Deploy') {
        when { expression { env.GIT_BRANCH == 'origin/main' || env.BRANCH_NAME == 'main' } }
            steps {
                // Create two "Secret text" credentials in Jenkins with these ids
                withCredentials([
                    string(credentialsId: 'cardforge-admin-token', variable: 'ADMIN_TOKEN'),
                    string(credentialsId: 'cardforge-db-password', variable: 'POSTGRES_PASSWORD')
                ]) {
                    sh 'docker compose up -d --build'
                }
            }
        }
    }

    post {
        success { echo "CardForge build #${env.BUILD_NUMBER} succeeded." }
        failure { echo "CardForge build #${env.BUILD_NUMBER} failed. Check the stage logs." }
        cleanup { cleanWs() }
    }
}
