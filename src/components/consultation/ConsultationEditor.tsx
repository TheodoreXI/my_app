// src/components/consultation/ConsultationEditor.tsx
'use client';

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Placeholder from '@tiptap/extension-placeholder'

const ConsultationEditor = ({ onChange, initialContent }: { onChange: (html: string) => void, initialContent?: string }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: 'Write your consultation notes here...',
      }),
    ],
    content: initialContent || `
      <h3>Anamnèse</h3>
      <p></p>
      <h3>Examen Clinique</h3>
      <p></p>
      <h3>Diagnostic</h3>
      <p></p>
      <h3>Plan Thérapeutique</h3>
      <p></p>
    `,
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-[400px] px-4 py-2 border rounded-md',
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  })

  return (
    <div className="border rounded-lg p-1 bg-white">
      <EditorContent editor={editor} />
    </div>
  )
}

export default ConsultationEditor;