/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Tldraw } from 'draw-stuff';
import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const container = document.getElementById('root')!
const root = createRoot(container)
root.render(
  <React.StrictMode>
    <Tldraw />
  </React.StrictMode>
)
