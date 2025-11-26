import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { MyCounterApp } from "./MyCounterApp";

describe('MyCounterApp', () => {
    test('shoul render the component', () => {
        render(<MyCounterApp/>);
        screen.debug()
        expect(screen.getByRole('heading',{level:1}).innerHTML).toContain(
            `counter : 10`
        )
        expect(screen.getByRole('button', {name: '+1'})).toBeDefined()
        expect(screen.getByRole('button', {name: '-1'})).toBeDefined()
        expect(screen.getByRole('button', {name: 'reset'})).toBeDefined()
    })
    test('should incerment the component', () =>{
        render(<MyCounterApp/>);
        const labellH1 = screen.getByRole('heading', {level: 1});
        const button = screen.getByRole('button', {name: '+1'});

        fireEvent.click(button);
        expect(labellH1.innerHTML).toContain('counter : 11')
    })
    test('should decerment the component', () =>{
        render(<MyCounterApp/>);
        const labellH1 = screen.getByRole('heading', {level: 1});
        const button = screen.getByRole('button', {name: '-1'});

        fireEvent.click(button);
        expect(labellH1.innerHTML).toContain('counter : 9')
    })
})