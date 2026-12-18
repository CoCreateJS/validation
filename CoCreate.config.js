module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/validation",
                "pathname": "/docs/validation/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "validation",
                "content-type": "{{content-type}}",
                "public": "true"
            }
        }
    ]
};