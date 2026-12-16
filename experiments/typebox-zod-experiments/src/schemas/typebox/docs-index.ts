import Type from 'typebox'

export const DocumentPageItemType = Type.Cyclic(
  {
    DocumentPageItemType: Type.Object({
      name: Type.String(),
      title: Type.Optional(Type.String()),
      description: Type.Optional(Type.String()),
      real_name: Type.Optional(Type.String()),
      container_type: Type.Optional(Type.Enum(['None', 'Normal', 'Virtual'])),
      children: Type.Optional(Type.Array(Type.Ref('DocumentPageItemType'))),
    }),
  },
  'DocumentPageItemType',
)

export const DocumentPageItemTypeStrict = Type.Cyclic(
  {
    DocumentPageItemType: Type.Object(
      {
        name: Type.String(),
        title: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        real_name: Type.Optional(Type.String()),
        container_type: Type.Optional(Type.Enum(['None', 'Normal', 'Virtual'])),
        children: Type.Optional(Type.Array(Type.Ref('DocumentPageItemType'))),
      },
      { additionalProperties: false },
    ),
  },
  'DocumentPageItemType',
)
export type DocumentPageItemType = Type.Static<typeof DocumentPageItemType>
export type DocumentPageItemTypeStrict = Type.Static<typeof DocumentPageItemTypeStrict>
