import './App.css'
import { useState } from 'react'
import data from './data/products.json'
import Accordion from './components/Accordion'
import ReviewPanel from './components/ReviewPanel'
import { useBundle } from './useBundle'

function App() {
  const bundle = useBundle()
  const [openStep, setOpenStep] = useState('cameras')

  return (
    <div className="layout">
      <div className="builder">
        <h1>Let's get started!</h1>
        <Accordion
          data={data}
          bundle={bundle}
          openStep={openStep}
          setOpenStep={setOpenStep}
        />
      </div>
      <ReviewPanel data={data} bundle={bundle} />
    </div>
  )
}

export default App