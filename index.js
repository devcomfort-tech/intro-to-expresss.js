import http from 'node:http'
import fs from 'node:fs'

const data = fs.readFileSync('./data/data.json')
const tours = JSON.parse(data)
const PORT = 3000

const server = http.createServer((req, res) => {
  const { method, url } = req
  let body = ''

  req.on('data', (chunk) => {
    body += chunk
  })

  req.on('end', () => {
    res.setHeader('Content-Type', 'application/json')

    // GET /api/v1/tours
    if (method === 'GET' && url === '/api/v1/tours') {
      res.writeHead(200)
      return res.end(
        JSON.stringify({
          status: 'success',
          data: {
            tours,
          },
        })
      )
    }

    // GET /api/v1/tours/:id
    else if (method === 'GET' && url.startsWith('/api/v1/tours/')) {
      const id = Number(url.split('/').pop())
      const tour = tours.find((tour) => tour.id === id)

      if (!tour) {
        res.writeHead(404)
        return res.end(
          JSON.stringify({
            status: 'fail',
            message: 'Tour not found',
          })
        )
      }

      res.writeHead(200)
      return res.end(
        JSON.stringify({
          status: 'success',
          data: {
            tour,
          },
        })
      )
    }

    // POST /api/v1/tours
    else if (method === 'POST' && url === '/api/v1/tours') {
      const newTourData = JSON.parse(body)

      // Auto-increment ID based on last item
      const newId = tours.length > 0 ? tours[tours.length - 1].id + 1 : 1
      const newTour = Object.assign({ id: newId }, newTourData)

      tours.push(newTour)

      // Persist to file
      fs.writeFile('./data/data.json', JSON.stringify(tours, null, 2), (err) => {
        if (err) {
          res.writeHead(500)
          return res.end(
            JSON.stringify({
              status: 'error',
              message: 'Failed to write data',
            })
          )
        }

        res.writeHead(201)
        return res.end(
          JSON.stringify({
            status: 'success',
            data: {
              tour: newTour,
            },
          })
        )
      })
    }

    // Fallback route
    else {
      res.writeHead(404)
      return res.end(
        JSON.stringify({
          status: 'fail',
          message: 'Route not found',
        })
      )
    }
  })
})

server.listen(PORT, () => {
  console.log(`Server is listening on port: ${PORT}`)
})