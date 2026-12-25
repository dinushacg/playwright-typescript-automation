import { Interface } from "node:readline"

interface BokingAPI {
    "firstname": string,
    "lastname": string,
    "totalprice": number,
    "depositpaid": boolean,
    "additionalneeds": string,
    "bookingdates": BookingDates
}

interface BookingDates {
    "checkin": string,
    "checkout": string
}