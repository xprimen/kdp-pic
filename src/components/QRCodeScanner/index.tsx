import { Html5QrcodeScanner } from "html5-qrcode";
import React from "react";

type Props = {
  setValue: React.Dispatch<React.SetStateAction<string>>;
};

const QRCodeScanner = ({ setValue }: Props) => {
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    let isCleared = false;
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 10,
        qrbox: {
          width: 250,
          height: 250,
        },
      },
      false,
    );
    const safeClear = () => {
      if (isCleared) return;
      isCleared = true;
      Promise.resolve(scanner.clear()).catch(() => {});
    };
    const success = (result: any) => {
      safeClear();
      setValue(result);
    };
    const error = (err: any) => {
      setError(err);
    };

    scanner.render(success, error);

    return () => {
      safeClear();
    };
  }, [setValue]);

  return (
    <section className="surface mx-4 text-center">
      <p className="mb-4">
        Izinkan akses kamera, lalu arahkan kode QR ke dalam bingkai.
      </p>
      <div id="reader"></div>
    </section>
  );
};

export default QRCodeScanner;
