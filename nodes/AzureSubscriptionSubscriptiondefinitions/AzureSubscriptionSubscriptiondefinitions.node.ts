import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSubscriptionSubscriptiondefinitions implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Subscription Subscriptiondefinitions',
                name: 'N8nDevAzureSubscriptionSubscriptiondefinitions',
                icon: { light: 'file:./azure-subscription-subscriptiondefinitions.png', dark: 'file:./azure-subscription-subscriptiondefinitions.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure subscription management client API for programmatic CRUD operations.',
                defaults: { name: 'Azure Subscription Subscriptiondefinitions' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSubscriptionSubscriptiondefinitionsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
