import {test, expect} from '../../src/api/fixtures/apiFixture';
import { UserService } from '../../src/api/services/UserService';

test('Validate user profile', async ({ userService}) =>
{

 const response = await userService.getProfile();

    console.log('Profile Status:', response.status());
   
 expect(response.ok()).toBeTruthy();

 const body = await response.json();
 expect(body.username).toBe('emilys');

});