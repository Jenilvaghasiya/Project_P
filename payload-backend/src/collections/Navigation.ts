import { CollectionConfig } from 'payload/types'

export const Navigation: CollectionConfig = {
  slug: 'navigation',
  admin: {
    useAsTitle: 'label',
    defaultColumns: ['label', 'url', 'order', 'isActive'],
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      required: true,
      admin: {
        description: 'The text that will appear in the navigation menu',
      },
    },
    {
      name: 'url',
      type: 'text',
      required: true,
      admin: {
        description: 'The URL or path (e.g., "/about", "/contact", "https://example.com")',
      },
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'link',
      options: [
        {
          label: 'Regular Link',
          value: 'link',
        },
        {
          label: 'Button (Primary)',
          value: 'button-primary',
        },
        {
          label: 'Button (Secondary)',
          value: 'button-secondary',
        },
      ],
      admin: {
        description: 'How this navigation item should be displayed',
      },
    },
    {
      name: 'openInNewTab',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Open link in a new tab/window',
      },
    },
    {
      name: 'order',
      type: 'number',
      required: true,
      defaultValue: 0,
      admin: {
        description: 'Order of appearance (lower numbers appear first)',
        position: 'sidebar',
      },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Show/hide this navigation item',
        position: 'sidebar',
      },
    },
    {
      name: 'mobileOnly',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Show only on mobile devices',
        position: 'sidebar',
      },
    },
    {
      name: 'desktopOnly',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Show only on desktop devices',
        position: 'sidebar',
      },
    },
  ],
}