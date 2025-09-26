const axios = require('axios');
const Alexa = require('ask-sdk-core');

const LaunchRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest';
    },
    async handle(handlerInput) {

        // ngrok tunnel to our local n8n instance
        const url = 'https://###';  // switch to your ngrok url
        let resposta = "Desculpe, não consegui obter uma resposta do servidor.";

        try {
            // This is where we make the POST request to the n8n webhook
            // in this case, we are sending a static question "Olá Jarvis" to start the conversation when we activate the skill
            // the headers are necessary to avoid ngrok browser warning page
            const response = await axios.post(url, { 'pergunta': "Olá Jarvis" , 'headers': { 'ngrok-skip-browser-warning': '1' } });
            //in n8n the answer is sent back all formatted, so we don't need the responseBuilder here
            resposta = response.data
            
            
        } catch (error) {
            console.error("Erro ao chamar API:", error.message);
        }

        return resposta
    }
};

// This is a sample intent handler, you can remove it if you don't need it
const HelloWorldIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'HelloWorldIntent';
    },
    handle(handlerInput) {
        const speakOutput = 'Hello World!';

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .getResponse();
    }
};

// This is our custom intent handler
// Here we capture the user's question and send it to the n8n webhook and where our AI agent will process it and return the answer 
const AgentIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AgentIntent';
    },
    async handle(handlerInput) {
        const pergunta = Alexa.getSlotValue(handlerInput.requestEnvelope, 'pergunta');

        // ngrok tunnel to our local n8n instance
        const url = 'https://###';  // switch to your ngrok url
        let resposta = "Desculpe, não consegui obter uma resposta do servidor.";

        try {
            // We make here the same POST request made in the LaunchRequestHandler
            // but this time we send the user's question captured from the slot 'pergunta'
            // the headers are necessary to avoid ngrok browser warning page
            const response = await axios.post(url, { pergunta , 'headers': { 'ngrok-skip-browser-warning': '1' } });
            resposta = response.data
            
            
        } catch (error) {
            console.error("Erro ao chamar API:", error.message);
        }

        return resposta
    }
};

// The following handlers are standard for most Alexa skills, you can customize the messages as you like
const HelpIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.HelpIntent';
    },
    handle(handlerInput) {
        const speakOutput = 'You can say hello to me! How can I help?';

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .reprompt(speakOutput)
            .getResponse();
    }
};

const CancelAndStopIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && (Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.CancelIntent'
                || Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.StopIntent');
    },
    handle(handlerInput) {
        const speakOutput = 'Goodbye!';

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .getResponse();
    }
};

const FallbackIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.FallbackIntent';
    },
    handle(handlerInput) {
        const speakOutput = 'Me perdoe, senhor, não pude localizar isso em meu banco de dados';

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .reprompt(speakOutput)
            .getResponse();
    }
};

const SessionEndedRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'SessionEndedRequest';
    },
    handle(handlerInput) {
        console.log(`~~~~ Session ended: ${JSON.stringify(handlerInput.requestEnvelope)}`);
        return handlerInput.responseBuilder.getResponse();
    }
};

const IntentReflectorHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest';
    },
    handle(handlerInput) {
        const intentName = Alexa.getIntentName(handlerInput.requestEnvelope);
        const speakOutput = `You just triggered ${intentName}`;

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .getResponse();
    }
};

const ErrorHandler = {
    canHandle() {
        return true;
    },
    handle(handlerInput, error) {
        const speakOutput = 'Me perdoe, senhor, ocorreu algum tipo de falha em meus sistemas, poderia, por favor, repetir?';
        console.log(`~~~~ Error handled: ${JSON.stringify(error)}`);

        return handlerInput.responseBuilder
            .speak(speakOutput)
            .reprompt(speakOutput)
            .getResponse();
    }
};

// Remenber to add your intent in the request handlers below
// Also, don't forget to add the intent in the skill configuration in the Alexa Developer Console
// and create the slot 'pergunta' in the AgentIntent intent
// Finally, you need to create a n8n workflow with a webhook node to receive the requests from Alexa
// and process them with your AI agent, then return the answer back to Alexa
// You can follow the tutorial in the README file of this project for more details
exports.handler = Alexa.SkillBuilders.custom()
    .addRequestHandlers(
        LaunchRequestHandler,
        HelloWorldIntentHandler,
        AgentIntentHandler,   // This is our custom intent handler
        HelpIntentHandler,
        CancelAndStopIntentHandler,
        FallbackIntentHandler,
        SessionEndedRequestHandler,
        IntentReflectorHandler)
    .addErrorHandlers(ErrorHandler)
    .withCustomUserAgent('sample/hello-world/v1.2')
    .lambda();