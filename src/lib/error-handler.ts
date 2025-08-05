import { HttpStatus } from "@/shared/types/http";
import createHttpError from "http-errors";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

export class APIError extends Error {
  status: number;
  cause?: unknown;
  constructor(
    message: string,
    status = HttpStatus.INTERNAL_SERVER_ERROR,
    cause = {}
  ) {
    super(message);
    this.status = status;
    this.cause = cause;
  }
}

// TODO: Log errors to instrumental service
export function errorHandler(err: unknown) {
  console.error("errorHandler: ", {
    err,
  });

  if (createHttpError.isHttpError(err) && err.expose) {
    return NextResponse.json(
      { error: { message: err.message } },
      { status: err.statusCode }
    );
  } else if (err instanceof APIError) {
    return NextResponse.json(
      { error: { message: err.message } },
      { status: err.status }
    );
  } else if (err instanceof ZodError) {
    return NextResponse.json(
      {
        error: {
          message: err.errors
            .map((item) => `${item.path}: ${item.message}`)
            .join(", "),
        },
      },
      {
        status: HttpStatus.BAD_REQUEST,
      }
    );
  } else {
    console.error(err);
    return NextResponse.json(
      {
        error: { message: "Internal Server Error", err: err },
      },
      {
        status: createHttpError.isHttpError(err)
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR,
      }
    );
  }
}
