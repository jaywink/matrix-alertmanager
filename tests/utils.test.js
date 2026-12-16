/* eslint-disable no-undef */
const chai = require('chai')
const fixtures = require('./fixtures')
const utils = require('../src/utils')

const expect = chai.expect
require('dotenv').config({path: '.env.default'})

describe('utils', function() {
    describe('formatAlert', function() {
        before(() => {
            this.prev = process.env.ALERT_LINKS
            process.env.ALERT_LINKS = '🔕 Silence:{silenceURL}'
        })
        after(() => {
            process.env.ALERT_LINKS = this.prev
        })

        it('renders the silence link into the message', () => {
            const message = utils.formatAlert(fixtures.alerts.alerts[0], fixtures.alerts.externalURL)
            expect(message).to.include(
                '<a href=" http://1.2.3.4/#/silences/new?filter=' +
                '%7Balertname%3D%22DiskSpace%22' +
                '%2Cdevice%3D%22%2Fdev%2Fsda1%22' +
                '%2Cfstype%3D%22ext4%22' +
                '%2Chost%3D%22foo%22' +
                '%2Cinstance%3D%221.2.3.4%22' +
                '%2Cjob%3D%22node%22' +
                '%2Cmountpoint%3D%22%2F%22%7D' +
                ' ">'
            )
        })
    })
})
