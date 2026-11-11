// ds-245150200111024 — tes regresi xxeFileDisclosureChallenge
import { describe, it, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import request from 'supertest'
import type { Express } from 'express'
import { createTestApp } from './helpers/setup'

let app: Express

const marker = 'ds-245150200111024-XXE-SECRET'
const secretFile = path.join(os.tmpdir(), 'ds-245150200111024-xxe.txt')

before(async () => {
  fs.writeFileSync(secretFile, marker)
  app = (await createTestApp()).app
}, { timeout: 60000 })

after(() => {
  fs.rmSync(secretFile, { force: true })
})

function xxePayload (fileUrl: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE foo [
  <!ELEMENT foo ANY >
  <!ENTITY xxe SYSTEM "${fileUrl}">
]>
<trades>
  <metadata>
    <trader>
      <foo>&xxe;</foo>
      <!-- ds-245150200111024 -->
    </trader>
  </metadata>
</trades>`
}

void describe('Regresi: parser XML tidak boleh membaca file lokal (ds-245150200111024)', () => {
  void it('entitas eksternal file:///etc/passwd tidak bocor di respons', async () => {
    const res = await request(app)
      .post('/file-upload')
      .attach('file', Buffer.from(xxePayload('file:///etc/passwd')), {
        filename: 'payload.xml',
        contentType: 'application/xml'
      })
    assert.ok(!res.text.includes('root:'), 'isi /etc/passwd bocor lewat XXE')
  })

  void it('entitas eksternal ke file penanda buatan sendiri tidak bocor (lintas OS)', async () => {
    const res = await request(app)
      .post('/file-upload')
      .attach('file', Buffer.from(xxePayload(pathToFileURL(secretFile).href)), {
        filename: 'payload-marker.xml',
        contentType: 'application/xml'
      })
    assert.ok(!res.text.includes(marker), 'isi file lokal bocor lewat XXE')
  })
})