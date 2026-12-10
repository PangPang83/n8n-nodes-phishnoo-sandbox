import type { IAuthenticateGeneric, ICredentialTestRequest, ICredentialType, INodeProperties } from 'n8n-workflow';

export class PhishnooSandboxApi implements ICredentialType {
  name = 'phishnooSandboxApi';
  displayName = 'Phishnoo Sandbox API';
  icon: ICredentialType['icon'] = 'file:../nodes/phishnoo.svg';
  documentationUrl = 'https://api.phishnoo.nl/docs';
  properties: INodeProperties[] = [{displayName: 'Sandbox key', name: 'sandboxKey', type: 'string',
    typeOptions: {password: true}, default: '', required: true}];
  authenticate: IAuthenticateGeneric = {type: 'generic', properties: {
    headers: {Authorization: '=Bearer {{$credentials.sandboxKey}}'},
  }};
  test: ICredentialTestRequest = {
    request: {
      method: 'GET',
      baseURL: 'https://api.phishnoo.nl',
      url: '/v1/me',
    },
  };
}

