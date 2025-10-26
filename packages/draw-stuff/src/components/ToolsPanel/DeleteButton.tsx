import * as React from 'react'
import { ToolButton } from '~components/Primitives/ToolButton'
import { Tooltip } from '~components/Primitives/Tooltip'
import { TrashIcon } from '~components/Primitives/icons'
import { useTldrawApp } from '~hooks'

export function DeleteButton() {
  const app = useTldrawApp()

  const handleDelete = React.useCallback(() => {
    app.delete()
  }, [app])

  const hasSelection = app.useStore(
    (s) =>
      s.appState.status === 'idle' &&
      s.document.pageStates[s.appState.currentPageId].selectedIds.length > 0
  )

  return (
    <Tooltip label="Delete" kbd="⌫" id="TD-Delete">
      <ToolButton
        aria-label="Delete"
        variant="circle"
        disabled={!hasSelection}
        onSelect={handleDelete}
      >
        <TrashIcon />
      </ToolButton>
    </Tooltip>
  )
}
