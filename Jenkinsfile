
pipeline {
    agent any

    parameters {
        choice(
            name: 'TEST_SUITE',
            choices: [
                'test',
                'regression',
                'webtests',
                'chrome',
                'CucumberRegression'
            ],
            description: 'Select Playwright Test Suite'
        )
    }

    // Jenkins Credentials integration
    environment {
        API_TOKEN = credentials('my-api-token')
    }

    stages {

        stage('Checkout Code') {
            steps {
                echo 'Fetching code from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies'
                bat 'call npm ci'
            }
        }

        stage('Check Jenkins Credentials') {
            steps {
                bat '''
                    if defined API_TOKEN (
                        echo API token is available
                    ) else (
                        echo API token is missing
                        exit /b 1
                    )
                '''
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                echo "Selected Suite: ${params.TEST_SUITE}"
                bat "call npm run ${params.TEST_SUITE}"
            }
        }
    }

    post {
        success {
            echo 'All tests executed successfully!'
        }

        failure {
            echo 'Pipeline execution failed!'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}

// Testing Jenkins Credentials integration
