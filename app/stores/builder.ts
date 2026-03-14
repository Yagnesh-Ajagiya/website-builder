import { defineStore } from 'pinia'

export interface Block {
  id: string
  type: 'heading' | 'text' | 'image' | 'button' | 'video' | 'divider' | 'card' | 'grid'
  props: Record<string, unknown>
  children?: Block[]
}

export interface BuilderState {
  blocks: Block[]
  selectedBlockId: string | null
  isDirty: boolean
  history: Block[][]
  historyIndex: number
}

export const useBuilderStore = defineStore('builder', {
  state: (): BuilderState => ({
    blocks: [],
    selectedBlockId: null,
    isDirty: false,
    history: [[]],
    historyIndex: 0,
  }),

  getters: {
    selectedBlock: (state) => {
      if (!state.selectedBlockId) return null
      return state.blocks.find(b => b.id === state.selectedBlockId) ?? null
    },
    canUndo: (state) => state.historyIndex > 0,
    canRedo: (state) => state.historyIndex < state.history.length - 1,
  },

  actions: {
    addBlock(block: Block) {
      this.blocks.push(block)
      this.saveHistory()
      this.isDirty = true
    },

    removeBlock(id: string) {
      this.blocks = this.blocks.filter(b => b.id !== id)
      if (this.selectedBlockId === id) this.selectedBlockId = null
      this.saveHistory()
      this.isDirty = true
    },

    selectBlock(id: string | null) {
      this.selectedBlockId = id
    },

    updateBlockProps(id: string, props: Record<string, unknown>) {
      const block = this.blocks.find(b => b.id === id)
      if (block) {
        block.props = { ...block.props, ...props }
        this.isDirty = true
      }
    },

    saveHistory() {
      // Truncate redo history
      this.history = this.history.slice(0, this.historyIndex + 1)
      this.history.push(JSON.parse(JSON.stringify(this.blocks)))
      this.historyIndex = this.history.length - 1
    },

    undo() {
      if (this.canUndo) {
        this.historyIndex--
        this.blocks = JSON.parse(JSON.stringify(this.history[this.historyIndex]))
      }
    },

    redo() {
      if (this.canRedo) {
        this.historyIndex++
        this.blocks = JSON.parse(JSON.stringify(this.history[this.historyIndex]))
      }
    },

    clearCanvas() {
      this.blocks = []
      this.selectedBlockId = null
      this.saveHistory()
      this.isDirty = false
    },
  },
})
