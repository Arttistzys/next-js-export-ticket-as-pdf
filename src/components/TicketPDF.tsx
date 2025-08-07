// components/TicketPDF.tsx
import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
    Image,
  } from '@react-pdf/renderer';
  
  const styles = StyleSheet.create({
    page: {
      backgroundColor: '#fff0f0',
      padding: 40,
      fontFamily: 'Helvetica',
    },
    header: {
      backgroundColor: '#b30000',
      color: 'white',
      padding: 15,
      borderRadius: 8,
      marginBottom: 20,
      textAlign: 'center',
    },
    logo: {
      width: 80,
      height: 80,
      marginBottom: 10,
      alignSelf: 'center',
    },
    ticketBox: {
      backgroundColor: '#ffffff',
      border: '2 solid #b30000',
      borderRadius: 10,
      padding: 20,
      marginBottom: 30,
    },
    ticketText: {
      fontSize: 14,
      marginBottom: 8,
      color: '#333',
    },
    qrcode: {
      width: 120,
      height: 120,
      alignSelf: 'center',
    },
  });
  
  interface TicketPDFProps {
    name: string;
    ticketId: string;
    qrImageUrl: string;
  }
  
  export const TicketPDF = ({ name, ticketId, qrImageUrl }: TicketPDFProps) => (
    <Document>
      <Page size="A4" style={styles.page}>
        <Image src="/logo.png" style={styles.logo} />
        <Text style={styles.header}>VIP EVENT TICKET</Text>
  
        <View style={styles.ticketBox}>
          <Text style={styles.ticketText}>Name: {name}</Text>
          <Text style={styles.ticketText}>Ticket ID: {ticketId}</Text>
          <Text style={styles.ticketText}>Venue: Bangkok Arena</Text>
          <Text style={styles.ticketText}>Date: 31 December 2025</Text>
          <Text style={styles.ticketText}>Time: 19:00 - 00:00</Text>
  
          <Text style={{ textAlign: 'center', marginTop: 15, marginBottom: 5 }}>
            Scan at Entrance
          </Text>
  
          <Image src={qrImageUrl} style={styles.qrcode} />
        </View>
      </Page>
    </Document>
  );
  