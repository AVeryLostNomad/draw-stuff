import * as Dialog from '@radix-ui/react-dialog'
import { Cross2Icon } from '@radix-ui/react-icons'
import * as React from 'react'
import { IconButton } from '~components/Primitives/IconButton'
import { Kbd } from '~components/Primitives/Kbd'
import { RowButton } from '~components/Primitives/RowButton'
import { breakpoints } from '~components/breakpoints'
import { useContainer } from '~hooks'
import { styled } from '~styles'

export function KeyboardShortcutDialog({
  onOpenChange,
}: {
  onOpenChange?: (open: boolean) => void
}) {
  const container = useContainer()

  const shortcuts = {
    Tools: [
      { label: 'Select', kbd: '1' },
      { label: 'Draw', kbd: '2' },
      { label: 'Eraser', kbd: '3' },
      { label: 'Rectangle', kbd: '4' },
      { label: 'Ellipse', kbd: '5' },
      { label: 'Triangle', kbd: '6' },
      { label: 'Line', kbd: '7' },
      { label: 'Arrow', kbd: '8' },
      { label: 'Text', kbd: '9' },
      { label: 'Sticky', kbd: '0' },
    ],
    View: [
      { label: 'Zoom In', kbd: '#+' },
      { label: 'Zoom Out', kbd: '#-' },
      { label: 'Zoom To 100%', kbd: '⇧+0' },
      { label: 'Zoom To Fit', kbd: '⇧+1' },
      { label: 'Zoom To Selection', kbd: '⇧+2' },
      { label: 'Dark Mode', kbd: '#⇧D' },
      { label: 'Focus Mode', kbd: '#.' },
      { label: 'Show Grid', kbd: '#⇧G' },
    ],
    Transform: [
      { label: 'Flip Horizontal', kbd: '⇧H' },
      { label: 'Flip Vertical', kbd: '⇧V' },
      { label: 'Lock / Unlock', kbd: '#⇧L' },
      { label: 'Move To Front', kbd: '⇧]' },
      { label: 'Move Forward', kbd: ']' },
      { label: 'Move Backward', kbd: '[' },
      { label: 'Move To Back', kbd: '⇧[' },
    ],
    File: [
      { label: 'New Project', kbd: '#N' },
      { label: 'Open', kbd: '#O' },
      { label: 'Save', kbd: '#S' },
      { label: 'Save As', kbd: '#⇧S' },
      { label: 'Upload Media', kbd: '#U' },
    ],
    Edit: [
      { label: 'Undo', kbd: '#Z' },
      { label: 'Redo', kbd: '#⇧Z' },
      { label: 'Cut', kbd: '#X' },
      { label: 'Copy', kbd: '#C' },
      { label: 'Paste', kbd: '#V' },
      { label: 'Select All', kbd: '#A' },
      { label: 'Delete', kbd: '⌫' },
      { label: 'Duplicate', kbd: '#D' },
    ],
  }

  return (
    <Dialog.Root onOpenChange={onOpenChange}>
      {/* // todo: hide if no keyboard is attached */}
      <Dialog.Trigger asChild>
        <RowButton id="TD-HelpItem-Keyboard" variant="wide">
          Keyboard Shortcuts
        </RowButton>
      </Dialog.Trigger>
      <Dialog.Portal container={container.current}>
        <DialogOverlay />
        <DialogContent>
          <DialogTitle>
            Keyboard Shortcuts
            <Dialog.Close asChild>
              <DialogIconButton>
                <Cross2Icon />
              </DialogIconButton>
            </Dialog.Close>
          </DialogTitle>
          <StyledColumns bp={breakpoints}>
            {Object.entries(shortcuts).map(([key, value]) => (
              <StyledSection key={key}>
                <Label>
                  {key}
                </Label>
                <ContentItem>
                  {value.map((shortcut) => (
                    <StyledItem key={shortcut.label}>
                      {shortcut.label}
                      <Kbd variant="menu">{shortcut.kbd}</Kbd>
                    </StyledItem>
                  ))}
                </ContentItem>
              </StyledSection>
            ))}
          </StyledColumns>
        </DialogContent>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

const Label = styled('h3', {
  fontSize: '$2',
  color: '$text',
  fontFamily: '$ui',
  margin: 0,
  paddingBottom: '$5',
})

const StyledSection = styled('div', {
  breakInside: 'avoid',
  paddingBottom: 24,
})

const ContentItem = styled('ul', {
  listStyleType: 'none',
  width: '100%',
  padding: 0,
  margin: 0,
})

const StyledItem = styled('li', {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: 32,
  minHeight: 32,
  width: '100%',
  outline: 'none',
  color: '$text',
  fontFamily: '$ui',
  fontWeight: 400,
  fontSize: '$1',
  borderRadius: 4,
  userSelect: 'none',
  WebkitUserSelect: 'none',
  margin: 0,
  padding: '0 0',
})

const DialogContent = styled(Dialog.Content, {
  borderRadius: 6,
  boxShadow: 'hsl(206 22% 7% / 35%) 0px 10px 38px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px',
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 'fit-content',
  maxWidth: '90vw',
  maxHeight: '74vh',
  overflowY: 'auto',
  padding: 25,
  zIndex: 9999,
  pointerEvents: 'all',
  background: '$panel',
  '&:focus': { outline: 'none' },
})

const StyledColumns = styled('div', {
  maxWidth: '100%',
  width: 'fit-content',
  height: 'fit-content',
  overflowY: 'auto',
  columnGap: 64,
  variants: {
    bp: {
      mobile: {
        columns: 1,
        [`& ${StyledSection}`]: {
          minWidth: '0px',
        },
      },
      small: {
        columns: 2,
        [`& ${StyledSection}`]: {
          minWidth: '200px',
        },
      },
      medium: {
        columns: 3,
      },
      large: {
        columns: 3,
      },
    },
  },
})

const DialogOverlay = styled(Dialog.Overlay, {
  backgroundColor: '$overlay',
  position: 'fixed',
  inset: 0,
  zIndex: 9998,
})

const DialogIconButton = styled(IconButton, {
  fontFamily: 'inherit',
  borderRadius: '100%',
  height: 25,
  width: 25,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '$text',
  cursor: 'pointer',
  '&:hover': { backgroundColor: '$hover' },
})

const DialogTitle = styled(Dialog.Title, {
  fontFamily: '$body',
  fontSize: '$3',
  color: '$text',
  paddingBottom: 32,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  margin: 0,
})
