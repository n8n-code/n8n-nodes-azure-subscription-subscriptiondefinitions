import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSubscriptionSubscriptiondefinitionsApi implements ICredentialType {
        name = 'N8nDevAzureSubscriptionSubscriptiondefinitionsApi';

        displayName = 'Azure Subscription Subscriptiondefinitions API';

        icon: Icon = { light: 'file:../nodes/AzureSubscriptionSubscriptiondefinitions/azure-subscription-subscriptiondefinitions.png', dark: 'file:../nodes/AzureSubscriptionSubscriptiondefinitions/azure-subscription-subscriptiondefinitions.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Subscription Subscriptiondefinitions API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
