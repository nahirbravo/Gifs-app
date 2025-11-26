import {describe, test, expect} from 'vitest';
import {render, screen} from '@testing-library/react';
import { CustomHeader } from './CustomHeaders';



describe('Custom headers' , () => {

 const title = 'Test title';
const description = 'Description gif';

test('should render the titile correctly', () => {
 
  render(<CustomHeader title={title}/>)
  expect(screen.getByText(title)).toBeDefined()

});
test ('should render description when provided', () => {
  
   render (<CustomHeader title = {title} description = {description}/>)
   expect(screen.getByText(description)).toBeDefined()
   

});
test ('should not render description when not provided', () => {
  const {container } = render (<CustomHeader title = {title} description = {description}  />)
 
  const divElement = container.querySelector('.content-center');
  const p = divElement?.querySelector('p');

  expect(p?.innerHTML).toBe(description)
});
})