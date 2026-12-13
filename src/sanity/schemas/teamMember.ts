const teamMember = {
  name: 'teamMember',
  title: 'Miembro del equipo',
  type: 'document',
  fields: [
    { name: 'name', title: 'Nombre', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'role', title: 'Cargo', type: 'string' },
    { name: 'photo', title: 'Foto', type: 'image', options: { hotspot: true } },
    {
      name: 'credentials',
      title: 'Credenciales (viñetas)',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Cada línea es una viñeta debajo del cargo.',
    },
    { name: 'order', title: 'Orden', type: 'number', description: 'Menor número aparece primero.' },
  ],
  preview: {
    select: { title: 'name', subtitle: 'role', media: 'photo' },
  },
};
export default teamMember;
