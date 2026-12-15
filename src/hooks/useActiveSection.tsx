export function useActiveSection(
    sectionIds: readonly string[]
): string {
    return sectionIds[0] ?? ''
}