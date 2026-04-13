import React, { useEffect, useState } from 'react'
import Plot from 'react-plotly.js'

export default function G2_Domaines() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetch('/data/g2_domaines.json')
      .then(r => r.json())
      .then(setData)
  }, [])

  if (data.length === 0) return <p>Chargement...</p>

  return (
    <Plot
      data={[{
        type: 'bar',
        orientation: 'h',
        x: data.map(d => d.nb_metiers),
        y: data.map(d => d.domaine),
        marker: { color: '#4F46E5' }
      }]}
      layout={{
        title: 'Nombre de métiers par grand domaine',
        height: 500,
        margin: { l: 320 }
      }}
      style={{ width: '100%' }}
    />
  )
}