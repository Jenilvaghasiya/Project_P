import { GlobalConfig } from 'payload/types'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  fields: [
    {
      name: 'siteName',
      type: 'text',
      defaultValue: 'Premier Document Imaging Solutions',
    },
    {
      name: 'siteDescription',
      type: 'textarea',
      defaultValue: 'The best way to store and retrieve your documents',
    },
    {
      name: 'contactInfo',
      type: 'group',
      fields: [
        {
          name: 'email',
          type: 'email',
          defaultValue: 'contact@premierdis.com',
        },
        {
          name: 'phone',
          type: 'text',
          defaultValue: '(816) 399-5434',
        },
        {
          name: 'tollFree',
          type: 'text',
          defaultValue: '(888) 799-7473',
        },
        {
          name: 'address',
          type: 'textarea',
          defaultValue: 'Premier Document Imaging Solutions\nP.O. Box 10300\nKansas City, MO 64190',
        },
      ],
    },
    {
      name: 'socialMedia',
      type: 'group',
      fields: [
        {
          name: 'facebook',
          type: 'text',
        },
        {
          name: 'twitter',
          type: 'text',
        },
        {
          name: 'linkedin',
          type: 'text',
        },
      ],
    },
  ],
}