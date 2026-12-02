import base64
import json
import logging
import os
import re

import boto3
from botocore.exceptions import BotoCoreError, ClientError


logger = logging.getLogger()
logger.setLevel(logging.INFO)
ses = boto3.client("sesv2")


def response(status_code, payload):
    return {
        "statusCode": status_code,
        "headers": {
            "content-type": "application/json",
            "cache-control": "no-store",
        },
        "body": json.dumps(payload),
    }


def lambda_handler(event, context):
    request_context = event.get("requestContext", {})
    http = request_context.get("http", {})
    if http.get("method") != "POST":
        return response(405, {"error": "Method not allowed."})

    body = event.get("body") or ""
    if event.get("isBase64Encoded"):
        try:
            body = base64.b64decode(body).decode("utf-8")
        except (ValueError, UnicodeDecodeError):
            return response(400, {"error": "Invalid request body."})

    try:
        payload = json.loads(body)
    except (TypeError, json.JSONDecodeError):
        return response(400, {"error": "Request body must be valid JSON."})

    if not isinstance(payload, dict):
        return response(400, {"error": "Request body must be a JSON object."})
    if payload.get("website"):
        return response(400, {"error": "Invalid submission."})

    name = payload.get("name")
    email = payload.get("email")
    message = payload.get("message")
    if not all(isinstance(value, str) for value in (name, email, message)):
        return response(400, {"error": "Name, email, and message are required."})

    name = " ".join(name.split())
    email = email.strip()
    message = message.strip()

    if not name or len(name) > 100:
        return response(400, {"error": "Name must be between 1 and 100 characters."})
    if (
        len(email) > 254
        or "\r" in email
        or "\n" in email
        or not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email)
    ):
        return response(400, {"error": "Enter a valid email address."})
    if not message or len(message) > 5000:
        return response(400, {"error": "Message must be between 1 and 5000 characters."})

    try:
        ses.send_email(
            FromEmailAddress=os.environ["SENDER_EMAIL"],
            Destination={"ToAddresses": [os.environ["RECIPIENT_EMAIL"]]},
            ReplyToAddresses=[email],
            Content={
                "Simple": {
                    "Subject": {
                        "Data": f"Portfolio contact from {name}",
                        "Charset": "UTF-8",
                    },
                    "Body": {
                        "Text": {
                            "Data": f"Name: {name}\nEmail: {email}\n\n{message}",
                            "Charset": "UTF-8",
                        }
                    },
                }
            },
        )
    except (BotoCoreError, ClientError) as error:
        logger.error("SES send failed: %s", type(error).__name__)
        return response(500, {"error": "Unable to send your message right now."})

    return response(200, {"message": "Message sent."})
