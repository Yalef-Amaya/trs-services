import { Rule } from 'sanity'

export default {
  name: 'product',
  title: 'Producto',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (Rule: Rule) => Rule.required()
    },
    {
      name: 'price',
      title: 'Precio',
      type: 'number',
      validation: (Rule: Rule) => Rule.required().min(0)
    },
    {
      name: 'image',
      title: 'Imagen',
      type: 'image',
      options: { hotspot: true }
    },
    {
      name: 'description',
      title: 'Descripción',
      type: 'text'
    },
    // Nuevo campo categoría
    {
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          { title: 'Celulares', value: 'celulares' },
          { title: 'Computadores', value: 'computadores' },
          { title: 'Seguridad', value: 'seguridad' }
        ]
      },
      validation: (Rule: Rule) => Rule.required()
    }
  ]
}