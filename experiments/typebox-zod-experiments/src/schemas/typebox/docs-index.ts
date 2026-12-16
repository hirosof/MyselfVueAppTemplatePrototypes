import Type from 'typebox'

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

export const DocumentTypeItemTypeStrict = Type.Object(
  {
    name: Type.String(),
    title: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    real_name: Type.Optional(Type.String()),
    pageItems: Type.Optional(Type.Array(DocumentPageItemTypeStrict)),
  },
  { additionalProperties: false },
)

export type DocumentPageItemTypeStrict = Type.Static<typeof DocumentPageItemTypeStrict>
export type DocumentTypeItemTypeStrict = Type.Static<typeof DocumentTypeItemTypeStrict>

export const DocumentItems: DocumentTypeItemTypeStrict[] = [
  {
    name: 'example',
    description: 'サンプルドキュメントです。',
    title: 'サンプル',
    pageItems: [
      {
        name: 'basics',
        title: '基本',
        description: '基本的なサンプルセットです。',
        container_type: 'Normal',
        children: [
          {
            name: 'Heading',
            title: '見出しサンプル',
          },
          {
            name: 'HeadingJP',
            real_name: 'Heading_JP',
            title: '見出しサンプル (日本語表記)',
          },
          {
            name: 'Table',
            title: '表サンプル',
          },
          {
            name: 'CodeBlock',
            real_name: 'code_block',
            title: 'コードブロックのサンプル',
          },
          { name: 'mermaid', title: 'Mermaidのサンプル' },
        ],
      },
      {
        name: 'dummy',
        description: 'ダミー項目です',
        children: [
          {
            name: 'dummy_page',
            description: 'ダミーページ項目です',
          },
        ],
      },
    ],
  },
  {
    name: 'example_by_ai',
    title: 'AI生成サンプル集',
    description: 'AI生成のサンプル集です',
    pageItems: [
      {
        name: 'by_claude',
        title: 'Claude製',
        description: 'Claude製のサンプル集です',
        container_type: 'Normal',
        children: [
          {
            name: 'markdown',
            title: 'Markdown',
            description: 'Markdownのサンプル集です',
            container_type: 'Normal',
            children: [
              { name: 'Readme', real_name: 'README' },
              { name: '01-commonmark-basics' },
              { name: '02-gfm-extensions' },
              { name: '03-code-blocks' },
              { name: '04-components' },
              { name: '05-attributes' },
              { name: '06-frontmatter-binding' },
              { name: '07-optional-plugins' },
              { name: '08-html' },
              { name: '09-edge-cases' },
              { name: '10-realistic-doc-page' },
            ],
          },
          {
            name: 'mermaid',
            title: 'Mermaid',
            description: 'Mermaid系のサンプルです',
            container_type: 'Virtual',
            children: [
              {
                name: 'mermaid-samples',
                real_name: 'mermaid-samples-by-claude',
                title: 'Mermaid サンプル集A',
              },
              {
                name: 'mermaid-large-samples',
                real_name: 'mermaid-large-samples-by-claude',
                title: 'Mermaid サンプル集B（大規模版）',
              },
              {
                name: 'mermaid-xychart-samples',
                real_name: 'mermaid-xychart-samples-by-claude',
                title: 'Mermaid XY Chart サンプル集',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'dummy',
    description: 'ダミー項目です',
    pageItems: [
      {
        name: 'dummy_page',
        description: 'ダミーページ項目です',
        children: [
          {
            name: 'dummy_folder_0',
            container_type: 'Normal',

            children: [
              {
                name: 'terminal_0',
              },
              {
                name: 'test',
                children: [{ name: 'test', children: [{ name: 'test' }] }],
              },
            ],
          },
          {
            name: 'dummy_folder_1',
            container_type: 'Normal',
          },
        ],
      },
      {
        name: 'dummy_page2',
        description: 'ダミーページ項目2です',
      },
    ],
  },
]
