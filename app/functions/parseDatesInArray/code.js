function parseDatesInArray(items) {
    // The dates of an array's items: every "..._at" value that is ISO 8601 text (such as
    // 2026-09-26T10:30:09.000Z) becomes a date, in the items themselves and in anything nested in them.
    // Used for a delivery's destinations, whose completed_at would otherwise reach the scenario as text.
    // Anything that is not such a value - null, a date already parsed, other text - is returned as it came.
    var ISO_8601 = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;

    function convert(value, key) {
        if (Array.isArray(value)) {
            return value.map(function (item) { return convert(item); });
        }
        if (value instanceof Date || value === null || value === undefined) {
            return value;
        }
        if (typeof value === 'object') {
            var copy = {};
            Object.keys(value).forEach(function (name) { copy[name] = convert(value[name], name); });
            return copy;
        }
        if (typeof value === 'string' && typeof key === 'string' && /_at$/.test(key) && ISO_8601.test(value)) {
            var date = new Date(value);
            return isNaN(date.getTime()) ? value : date;
        }
        return value;
    }

    return Array.isArray(items) ? convert(items) : items;
}
