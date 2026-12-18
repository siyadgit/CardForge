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
                sh '. ${VENV}/bin/activate && pytest backend -q --junitxml=test-results.xml'
            }
            post {
                always { junit allowEmptyResults: true, testResults: 'test-results.xml' }
            }
        }

        stage('Build Docker image') {
            steps {
                sh 'docker build -t ${APP_NAME}:${IMAGE_TAG} -t ${APP_NAME}:latest .'
            }
        }

        stage('Deploy') {
            when { branch 'main' }
            steps {
                // Create a "Secret text" credential with this id in Jenkins
                withCredentials([string(credentialsId: 'cardforge-admin-token',
                                        variable: 'ADMIN_TOKEN')]) {
                    sh '''
                        docker stop ${APP_NAME} || true
                        docker rm ${APP_NAME} || true
                        docker run -d --name ${APP_NAME} \
                            -p 5000:5000 \
                            -e ADMIN_TOKEN="${ADMIN_TOKEN}" \
                            -v cardforge_data:/app/backend/database \
                            --restart unless-stopped \
                            ${APP_NAME}:${IMAGE_TAG}
                    '''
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
