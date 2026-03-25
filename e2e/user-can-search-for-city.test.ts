import {test,expect} from '@playwright/test';
import {URLHOME} from './env.ts';

test('a user can search for a city and receive an option to navigate to said city', async({page})=>{
    await page.goto(URLHOME)
    
    // api returns empty data up to 3 letters
    await page.getByRole('textbox', {name:/city/}).fill('ROC')

    // ui should show a ... in the list 
    const resultsTable = page.getByRole('table')
    expect(resultsTable.getByText('...')).toBeVisible();

    //ui should show results with a full search 
    await page.getByRole('textbox', {name:/city/}).fill('Rocklin')

    const resultsTableTwo = page.getByRole('table')
    expect(resultsTableTwo.getByText('Rocklin')).toBeVisible();
})