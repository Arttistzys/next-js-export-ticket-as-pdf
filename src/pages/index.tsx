'use client';

import { PDFDownloadLink } from '@react-pdf/renderer';
import { TicketPDF } from '@/components/TicketPDF';
import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import Image from 'next/image';
import { Geist, Geist_Mono } from 'next/font/google';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

const name = 'John Wick';
const ticketId = 'VIP-TICKET-2025-001';

export default function Home() {
  const [qrImageUrl, setQrImageUrl] = useState<string | null>(null);

  useEffect(() => {
    QRCode.toDataURL(ticketId).then(setQrImageUrl);
  }, []);

  return (
    <div
      className={`${geistSans.className} ${geistMono.className} font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20`}
    >
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div style={{ padding: 40 }}>
          <h1 style={{ color: '#b30000' }}>🎟️ Your Ticket</h1>

          {qrImageUrl && (
            <PDFDownloadLink
              document={<TicketPDF name={name} ticketId={ticketId} qrImageUrl={qrImageUrl} />}
              fileName="vip-ticket.pdf"
            >
              {({ loading }) =>
                loading ? 'Preparing your VIP ticket...' : (
                  <button style={{ backgroundColor: '#b30000', color: 'white', padding: '10px 20px', borderRadius: 8 }}>
                    Download VIP Ticket
                  </button>
                )
              }
            </PDFDownloadLink>
          )}
        </div>
      </main>

      {/* footer เหมือนเดิม */}
    </div>
  );
}
