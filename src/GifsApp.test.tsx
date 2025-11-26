
import {describe, expect, test} from 'vitest'
import {render} from '@testing-library/react'
import { GifsApp } from './GiftsApp'
describe('Gifs app', () => {
    test('sholuld render component prperly', () => {
        
        const {container} = render(<GifsApp/>)

        expect(container).toMatchSnapshot()
    })

})