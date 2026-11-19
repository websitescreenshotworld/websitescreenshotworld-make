it('parses completed_at of every destination and leaves the other fields alone', function () {
    var parsed = parseDatesInArray([
        { slot: 1, name: 'Marketing bucket', status: 'succeeded', completed_at: '2026-09-26T10:30:09.000Z' },
        { slot: 2, name: 'Archive', status: 'failed', completed_at: null }
    ]);
    assert.ok(parsed[0].completed_at instanceof Date);
    assert.ok(parsed[0].completed_at.getTime() === Date.UTC(2026, 8, 26, 10, 30, 9));
    assert.ok(parsed[0].name === 'Marketing bucket' && parsed[0].slot === 1);
    assert.ok(parsed[1].completed_at === null);
});

it('returns what is not an array as it came', function () {
    assert.ok(parseDatesInArray(null) === null);
    assert.ok(parseDatesInArray(undefined) === undefined);
});
