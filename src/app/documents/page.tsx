
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader, Printer, ArrowLeft, FileText, User, Calendar, Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/icons";

interface DocumentLine {
  num_factura: string;
  data: string;
  usuari: string;
  fpagament: string;
  concepte: string;
  preu_unitari: string;
  unitats: string;
  iva: string;
  dte: string;
  albara: string;
}

interface UserFiscalData {
  usuari: string;
  rol: string;
  empresa: string;
  fiscalid: string;
  adreca: string;
  telefon: string;
}

interface GroupedInvoice {
  num_factura: string;
  data: string;
  fpagament: string;
  usuari: string;
  items: DocumentLine[];
}

export default function DocumentsPage() {
  const [invoices, setInvoices] = useState<GroupedInvoice[]>([]);
  const [userMetadata, setUserMetadata] = useState<Record<string, UserFiscalData>>({});
  const [currentUser, setCurrentUser] = useState<{ usuari: string; rol: string } | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<GroupedInvoice | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchAllData = async () => {
      const savedUsuari = localStorage.getItem("usuari");
      const savedRol = localStorage.getItem("rol");

      if (!savedUsuari) {
        router.push("/login");
        return;
      }

      setCurrentUser({ usuari: savedUsuari, rol: savedRol || "client" });

      try {
        const apiId = "652i6tgub4wya";
        
        // 1. Fetch Users Metadata
        const usersResponse = await fetch(`https://sheetdb.io/api/v1/${apiId}?sheet=usuaris`);
        if (!usersResponse.ok) throw new Error("No s'han pogut carregar les dades d'usuaris.");
        const usersData: UserFiscalData[] = await usersResponse.json();
        const usersMap = usersData.reduce((acc, user) => {
          acc[user.usuari] = user;
          return acc;
        }, {} as Record<string, UserFiscalData>);
        setUserMetadata(usersMap);

        // 2. Fetch Document Lines
        const docsResponse = await fetch(`https://sheetdb.io/api/v1/${apiId}?sheet=documents`);
        if (!docsResponse.ok) throw new Error("No s'han pogut carregar els documents.");
        const docsData: DocumentLine[] = await docsResponse.json();

        // 3. Filter based on Role
        const role = savedRol?.toLowerCase() || "client";
        const isAdmin = ["admin", "administrador", "treballador"].includes(role);
        
        const filteredDocs = isAdmin 
          ? docsData 
          : docsData.filter(doc => doc.usuari === savedUsuari);

        // 4. Group by num_factura
        const grouped = filteredDocs.reduce((acc, line) => {
          if (!acc[line.num_factura]) {
            acc[line.num_factura] = {
              num_factura: line.num_factura,
              data: line.data,
              fpagament: line.fpagament,
              usuari: line.usuari,
              items: []
            };
          }
          acc[line.num_factura].items.push(line);
          return acc;
        }, {} as Record<string, GroupedInvoice>);

        setInvoices(Object.values(grouped).sort((a, b) => b.num_factura.localeCompare(a.num_factura)));
      } catch (err: any) {
        setError(err.message || "Error en carregar les dades de facturació.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllData();
  }, [router]);

  const handlePrint = () => {
    window.print();
  };

  const calculateInvoiceTotals = (invoice: GroupedInvoice) => {
    let baseTotal = 0;
    const ivaBreakdown: Record<string, { base: number; quota: number }> = {};

    invoice.items.forEach(item => {
      const preu = parseFloat(item.preu_unitari || "0");
      const unitats = parseFloat(item.unitats || "0");
      const dte = parseFloat(item.dte || "0");
      const ivaPerc = parseFloat(item.iva || "0");

      const lineTotalNet = (preu * unitats) * (1 - (dte / 100));
      const lineIvaQuota = lineTotalNet * (ivaPerc / 100);

      baseTotal += lineTotalNet;

      if (!ivaBreakdown[item.iva]) {
        ivaBreakdown[item.iva] = { base: 0, quota: 0 };
      }
      ivaBreakdown[item.iva].base += lineTotalNet;
      ivaBreakdown[item.iva].quota += lineIvaQuota;
    });

    const totalFinal = baseTotal + Object.values(ivaBreakdown).reduce((a, b) => a + b.quota, 0);

    return { baseTotal, ivaBreakdown, totalFinal };
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center bg-slate-50">
          <div className="text-center space-y-4">
            <Loader className="h-12 w-12 animate-spin text-primary mx-auto" />
            <p className="text-lg font-bold text-slate-600">Sincronitzant documents fiscals...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (selectedInvoice) {
    const { baseTotal, ivaBreakdown, totalFinal } = calculateInvoiceTotals(selectedInvoice);
    const clientData = userMetadata[selectedInvoice.usuari];

    return (
      <div className="flex min-h-screen flex-col bg-slate-100">
        <Header />
        <main className="flex-1 container py-12 px-4 print:p-0">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center print:hidden">
              <Button variant="outline" onClick={() => setSelectedInvoice(null)} className="font-bold">
                <ArrowLeft className="mr-2 h-4 w-4" /> Tornar al llistat
              </Button>
              <Button onClick={handlePrint} className="font-black bg-primary px-8">
                <Printer className="mr-2 h-4 w-4" /> Imprimir PDF
              </Button>
            </div>

            {/* ZONA FACTURA A4 */}
            <div id="zona-factura" className="bg-white shadow-2xl p-12 md:p-16 text-slate-800 font-body min-h-[297mm]">
              {/* Header Factura */}
              <div className="flex justify-between items-start border-b-4 border-primary pb-8 mb-12">
                <div className="space-y-4">
                  <Logo className="h-10 w-auto" />
                  <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">
                    Logística i Transport Professional
                  </div>
                </div>
                <div className="text-right">
                  <h1 className="text-5xl font-black text-primary mb-2 uppercase tracking-tighter">Factura</h1>
                  <div className="text-slate-500 font-bold">NUM: {selectedInvoice.num_factura}</div>
                  <div className="text-slate-500 font-bold">DATA: {selectedInvoice.data}</div>
                </div>
              </div>

              {/* Dades Fiscals Grid */}
              <div className="grid grid-cols-2 gap-12 mb-16">
                <div className="space-y-4">
                  <h3 className="text-xs font-black text-primary uppercase tracking-widest border-b pb-2">Emissor</h3>
                  <div className="font-black text-xl">TRANSANKOURI SL</div>
                  <div className="text-sm text-slate-600 leading-relaxed font-medium">
                    CIF: B12345678<br />
                    Carrer de la Logística, 123<br />
                    28001 Madrid, Espanya<br />
                    T: +34 911 23 45 67<br />
                    E: factura@transankouri.com
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xs font-black text-primary uppercase tracking-widest border-b pb-2">Client</h3>
                  <div className="font-black text-xl uppercase">{clientData?.empresa || selectedInvoice.usuari}</div>
                  <div className="text-sm text-slate-600 leading-relaxed font-medium">
                    NOM: {clientData?.usuari || selectedInvoice.usuari}<br />
                    NIF/CIF: {clientData?.fiscalid || "N/A"}<br />
                    ADREÇA: {clientData?.adreca || "No especificada"}<br />
                    TEL: {clientData?.telefon || "No especificat"}
                  </div>
                </div>
              </div>

              {/* Taula de Conceptes */}
              <div className="mb-16">
                <Table>
                  <TableHeader className="bg-slate-50 border-y-2 border-slate-200">
                    <TableRow>
                      <TableHead className="font-black text-primary uppercase text-[10px] tracking-widest">Albarà</TableHead>
                      <TableHead className="font-black text-primary uppercase text-[10px] tracking-widest">Concepte / Servei</TableHead>
                      <TableHead className="text-right font-black text-primary uppercase text-[10px] tracking-widest">Preu</TableHead>
                      <TableHead className="text-right font-black text-primary uppercase text-[10px] tracking-widest">Uni.</TableHead>
                      <TableHead className="text-right font-black text-primary uppercase text-[10px] tracking-widest">Dte.</TableHead>
                      <TableHead className="text-right font-black text-primary uppercase text-[10px] tracking-widest">Import</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedInvoice.items.map((item, idx) => {
                      const preu = parseFloat(item.preu_unitari || "0");
                      const unitats = parseFloat(item.unitats || "0");
                      const dte = parseFloat(item.dte || "0");
                      const importNet = (preu * unitats) * (1 - (dte / 100));
                      
                      return (
                        <TableRow key={idx} className="border-b border-slate-100">
                          <TableCell className="font-bold text-slate-500 text-xs">{item.albara}</TableCell>
                          <TableCell className="font-black text-slate-700">{item.concepte}</TableCell>
                          <TableCell className="text-right font-medium">{preu.toFixed(2)}€</TableCell>
                          <TableCell className="text-right font-medium">{unitats}</TableCell>
                          <TableCell className="text-right font-medium">{dte}%</TableCell>
                          <TableCell className="text-right font-black text-primary">{importNet.toFixed(2)}€</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {/* Totals i Resum IVA */}
              <div className="flex justify-end mb-16">
                <div className="w-full max-w-sm space-y-4">
                  <div className="bg-slate-50 p-6 rounded-2xl space-y-3">
                    <div className="flex justify-between text-sm font-bold text-slate-500 uppercase tracking-widest">
                      <span>Base Imposable Total</span>
                      <span>{baseTotal.toFixed(2)}€</span>
                    </div>
                    
                    {Object.entries(ivaBreakdown).map(([perc, data]) => (
                      <div key={perc} className="flex justify-between text-xs font-medium text-slate-500">
                        <span>Quota IVA {perc}% (Base {data.base.toFixed(2)}€)</span>
                        <span>{data.quota.toFixed(2)}€</span>
                      </div>
                    ))}
                    
                    <div className="border-t-2 border-slate-200 pt-3 mt-3 flex justify-between items-center">
                      <span className="text-lg font-black text-primary uppercase tracking-tighter">Total Factura</span>
                      <span className="text-3xl font-black text-primary">{totalFinal.toFixed(2)}€</span>
                    </div>
                  </div>
                  
                  <div className="px-6 space-y-1">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Forma de Pagament</div>
                    <div className="text-sm font-bold text-slate-600 uppercase">{selectedInvoice.fpagament}</div>
                  </div>
                </div>
              </div>

              {/* Peu Legal */}
              <div className="mt-auto pt-12 border-t border-slate-100 text-[9px] text-slate-400 leading-relaxed font-medium">
                <p className="mb-4">
                  <strong>AVÍS LEGAL:</strong> Inscrita al Registre Mercantil de Madrid, Tom 12345, Foli 67, Full M-89012. 
                  D'acord amb el Reglament (UE) 2016/679 de Protecció de Dades (RGPD), li informem que les seves dades 
                  estran tractades per TRANSANKOURI SL per a la gestió administrativa i logística del servei contractat. 
                  Pot exercir els seus drets d'accés, rectificació i supressió enviant un correu a lopd@transankouri.com.
                </p>
                <p className="text-center font-bold uppercase tracking-widest">Gràcies per confiar en el nostre servei logístic</p>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />
      <main className="flex-1 py-12 md:py-24">
        <div className="container px-4">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 mb-2">
                   <FileText className="h-6 w-6 text-primary" />
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">Arxiu Digital</span>
                </div>
                <h1 className="text-4xl font-black tracking-tight text-primary sm:text-6xl uppercase italic">
                  Els meus <span className="text-blue-600">Documents</span>
                </h1>
                <p className="text-slate-500 font-medium text-lg max-w-md">
                  Consulta i descarrega l'historial complet de les teves factures i serveis logístics realitzats.
                </p>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border flex items-center gap-4">
                  <div className="p-3 bg-primary/5 rounded-xl">
                      <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sessió Activa</p>
                      <p className="font-bold text-primary">{currentUser?.usuari} ({currentUser?.rol})</p>
                  </div>
              </div>
            </div>

            {error && (
              <Card className="bg-destructive/10 border-destructive/20 text-destructive">
                <CardContent className="p-6 font-bold">{error}</CardContent>
              </Card>
            )}

            {invoices.length === 0 && !isLoading && (
              <Card className="p-12 text-center space-y-6 bg-white border-dashed border-2">
                <div className="p-6 bg-slate-50 rounded-full w-fit mx-auto">
                    <FileText className="h-12 w-12 text-slate-300" />
                </div>
                <div className="space-y-2">
                    <h3 className="text-2xl font-black text-primary">No hi ha factures disponibles</h3>
                    <p className="text-slate-500 font-medium">Encara no s'ha generat cap document fiscal per a aquest compte.</p>
                </div>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {invoices.map((invoice) => {
                const { totalFinal } = calculateInvoiceTotals(invoice);
                return (
                  <Card key={invoice.num_factura} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20 bg-white overflow-hidden flex flex-col">
                    <CardHeader className="bg-slate-50/50 border-b p-6 flex flex-row items-center justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-xl font-black text-primary">Factura {invoice.num_factura}</CardTitle>
                        <CardDescription className="flex items-center gap-2 font-bold">
                           <Calendar className="h-3 w-3" /> {invoice.data}
                        </CardDescription>
                      </div>
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                         <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6 flex-1 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm font-medium">
                          <span className="text-slate-400 uppercase tracking-widest text-[10px] font-black">Empresa / Usuari</span>
                          <span className="text-primary font-bold truncate max-w-[150px]">{userMetadata[invoice.usuari]?.empresa || invoice.usuari}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400 uppercase tracking-widest text-[10px] font-black">Total Import</span>
                          <span className="text-2xl font-black text-primary">{totalFinal.toFixed(2)}€</span>
                        </div>
                      </div>
                      <Button onClick={() => setSelectedInvoice(invoice)} className="w-full font-black h-12 shadow-lg group-hover:scale-[1.02] transition-transform">
                        Gestionar Document
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
