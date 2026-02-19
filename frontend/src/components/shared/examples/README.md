# Component Examples

This directory contains example implementations for all UI components in the library.

## Structure

Each component has its own example file that demonstrates:
- Basic usage
- Variants and options
- Common use cases
- Best practices

## Adding New Examples

When adding a new component example:

1. Create a new file: `{component-name}-examples.tsx`
2. Import the component from `@/components/ui`
3. Use `ExampleSection` wrapper for each example
4. Add the component to `components-data.json`
5. Import and render in `component-preview.tsx`

## Guidelines

- Keep examples simple and focused
- Show real-world use cases
- Follow the project rulebook standards
- Use semantic HTML
- Ensure accessibility
