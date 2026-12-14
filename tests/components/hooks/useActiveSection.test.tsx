import { describe, it, expect } from 'vitest'
import { renderHook } from '@testing-library/react'

import { useActiveSection } from '../../../src/hooks/useActiveSection'

describe('useActiveSection', () => {
    it('defaults to the first navigation section', () => {
        const sectionIds = [
            'home',
            'projects',
            'skills',
            'about',
            'contact',
        ]

        const { result } = renderHook(() =>
            useActiveSection(sectionIds)
        )

        expect(result.current).toBe('home')
    })
})
