package com.digitalqueue.util;

import java.io.ByteArrayOutputStream;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.qrcode.QRCodeWriter;

import com.google.zxing.client.j2se.MatrixToImageWriter;

public class QRCodeGenerator {

    public static byte[] generateQRCode(
            String text,
            int width,
            int height)
            throws Exception {

        QRCodeWriter writer =
                new QRCodeWriter();

        var matrix =
                writer.encode(
                        text,
                        BarcodeFormat.QR_CODE,
                        width,
                        height);

        try (ByteArrayOutputStream stream = new ByteArrayOutputStream()) {

            MatrixToImageWriter.writeToStream(
                    matrix,
                    "PNG",
                    stream);

            return stream.toByteArray();
        }
    }
}