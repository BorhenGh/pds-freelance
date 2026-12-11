/**
 * DEMO ONLY: a fake backend so the front can be shown online without the Spring Boot API.
 * Every call to http://localhost:8080/api/v1 is answered with fictitious data kept in localStorage.
 * Active only in the "demo" build configuration (environment.demo = true).
 */
import { Injectable } from '@angular/core';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, delay, from, of, switchMap, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

const API = 'http://localhost:8080/api/v1';
const KEY = 'pds.demo-db.v2';
type Row = Record<string, any>;

function logo(text: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" rx="24" fill="${color}"/><text x="60" y="74" font-family="Arial,sans-serif" font-size="40" font-weight="700" fill="#fff" text-anchor="middle">${text}</text></svg>`;
  return [{ id: 1, name: text, type: 'image/svg+xml', picByte: btoa(svg) }];
}

function seed(): Row {
  const d = (s: string) => `${s}T09:00:00.000Z`;
  return {
    users: [
      { id: 1, firstname: 'Yassine', lastname: 'Freelance', email: 'freelance@demo.tn', password: 'demo1234', role: 'FREELANCER', numTel: 20000001, pays: 'TUNISIA' },
      { id: 2, firstname: 'Sarra', lastname: 'Recruteuse', email: 'entreprise@demo.tn', password: 'demo1234', role: 'ENTREPRISE', nomEntreprise: 'Atlas Digital (démo)', numTel: 20000002, pays: 'TUNISIA' },
      { id: 3, firstname: 'Amel', lastname: 'Designer', email: 'amel@demo.tn', password: 'demo1234', role: 'FREELANCER', numTel: 20000003, pays: 'TUNISIA' },
      { id: 4, firstname: 'Omar', lastname: 'Manager', email: 'medina@demo.tn', password: 'demo1234', role: 'ENTREPRISE', nomEntreprise: 'Medina Soft (démo)', numTel: 20000004, pays: 'FRANCE' },
    ],
    offres: [
      { id: 1, freelancer: 1, description: 'Applications web Angular et Spring Boot, de la maquette à la mise en ligne.', prix_heure: 25, domaineExpertise: 'DEVELOPPEMENT_LOGICIEL', technologie: 'ANGULAR', experience: 'TWO_TO_THREE_YEARS', natureDuTravail: 'FREELANCE', postDate: d('2026-11-20'), productImagess: logo('YF', '#2563EB') },
      { id: 2, freelancer: 1, description: 'API REST sécurisées en Java / Spring, avec tests et documentation.', prix_heure: 30, domaineExpertise: 'DEVELOPPEMENT_LOGICIEL', technologie: 'SPRING', experience: 'THREE_TO_SIX_YEARS', natureDuTravail: 'PART_TIME', postDate: d('2026-11-25'), productImagess: logo('API', '#16A34A') },
      { id: 3, freelancer: 3, description: 'Identité visuelle, logos et maquettes d’interfaces.', prix_heure: 20, domaineExpertise: 'CONCEPTION_GRAPHIQUE', technologie: 'PHOTOSHOP', experience: 'ONE_TO_TWO_YEARS', natureDuTravail: 'FREELANCE', postDate: d('2026-12-01'), productImagess: logo('AD', '#DB2777') },
      { id: 4, freelancer: 3, description: 'Sites vitrines rapides et responsives en React.', prix_heure: 22, domaineExpertise: 'DEVELOPPEMENT_LOGICIEL', technologie: 'REACT', experience: 'ONE_TO_TWO_YEARS', natureDuTravail: 'CONTRACT', postDate: d('2026-12-05'), productImagess: logo('RE', '#0891B2') },
    ],
    projets: [
      { id: 1, entreprise: 2, titre: 'Application de réservation', place: 'Tunis', description: 'Une application web pour réserver des créneaux en ligne, avec espace admin.', domaineExpertise: 'DEVELOPPEMENT_LOGICIEL', technologie: 'ANGULAR', budget: 4000, duree: 3, nombreDePostesVacants: 2, experience: 'TWO_TO_THREE_YEARS', natureDuTravail: 'FREELANCE', statusProjet: 'EN_COURS', postDate: d('2026-11-18'), productImages: logo('AT', '#7C3AED') },
      { id: 2, entreprise: 2, titre: 'Refonte d’une boutique en ligne', place: 'Sousse', description: 'Moderniser le catalogue et le tunnel de commande.', domaineExpertise: 'DEVELOPPEMENT_LOGICIEL', technologie: 'JAVASCRIPT', budget: 2500, duree: 2, nombreDePostesVacants: 1, experience: 'ONE_TO_TWO_YEARS', natureDuTravail: 'CONTRACT', statusProjet: 'EN_COURS', postDate: d('2026-11-28'), productImages: logo('AT', '#7C3AED') },
      { id: 3, entreprise: 4, titre: 'Campagne marketing digital', place: 'Sfax', description: 'Référencement et contenus pour le lancement d’un produit.', domaineExpertise: 'MARKETING_NUMERIQUE', technologie: 'SEO', budget: 1500, duree: 1, nombreDePostesVacants: 1, experience: 'ONE_TO_TWO_YEARS', natureDuTravail: 'PART_TIME', statusProjet: 'EN_COURS', postDate: d('2026-12-02'), productImages: logo('MS', '#EA580C') },
      { id: 4, entreprise: 4, titre: 'API de paiement', place: 'À distance', description: 'Service de paiement en Spring Boot, branché sur une passerelle de test.', domaineExpertise: 'DEVELOPPEMENT_LOGICIEL', technologie: 'SPRING', budget: 6000, duree: 4, nombreDePostesVacants: 1, experience: 'THREE_TO_SIX_YEARS', natureDuTravail: 'FREELANCE', statusProjet: 'EN_COURS', postDate: d('2026-12-06'), productImages: logo('MS', '#EA580C') },
    ],
    demandesF: [
      { id: 1, freelancer: 1, projet: 1, date_demande: d('2026-12-07'), etatD: 'En_Cours' },
      { id: 2, freelancer: 3, projet: 2, date_demande: d('2026-12-03'), etatD: 'Validée' },
      { id: 3, freelancer: 1, projet: 4, date_demande: d('2026-12-08'), etatD: 'Validée' },
    ],
    demandesRec: [
      { id: 1, entreprise: 2, offre: 3, date_demande: d('2026-12-04'), etatD: 'En_Cours' },
      { id: 2, entreprise: 4, offre: 1, date_demande: d('2026-12-06'), etatD: 'Validée' },
    ],
    tickets: [
      { id: 1, summary: 'Maquette de l’écran de réservation', description: 'Proposer 2 variantes desktop et mobile.', status: 'IN_PROGRESS', createdBy: 2, assignedTo: 1, lastUpdated: d('2026-12-09') },
      { id: 2, summary: 'Endpoint de paiement', description: 'POST /payments avec validation.', status: 'TO_DO', createdBy: 4, assignedTo: 1, lastUpdated: d('2026-12-08') },
      { id: 3, summary: 'Tests unitaires du service', description: 'Couvrir les cas d’erreur.', status: 'DONE', createdBy: 2, assignedTo: 1, lastUpdated: d('2026-12-06') },
    ],
    nextId: 100,
  };
}
function load(): Row {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch { /* ignore */ }
  const db = seed(); save(db); return db;
}
function save(db: Row): void { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* ignore */ } }

const ok = (body: unknown, status = 200) => of(new HttpResponse({ status, body })).pipe(delay(200));
const fail = (status: number, message: string, url: string) =>
  throwError(() => new HttpErrorResponse({ status, url, error: { message } })).pipe(delay(200));
const idOf = (v: any) => (v && typeof v === 'object' ? v.id : v == null || v === '' ? null : +v);
const STATUS = ['TO_DO', 'IN_PROGRESS', 'DONE'];

function fakeJwt(u: Row): string {
  const b64 = (o: object) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  const now = Math.floor(Date.now() / 1000);
  return `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ sub: u['email'], id: u['id'], role: u['role'], iat: now, exp: now + 86400 })}.demo`;
}
const readJsonPart = (form: FormData, name: string): Promise<Row> => {
  const part = form.get(name);
  if (!part) return Promise.resolve({});
  return typeof part === 'string' ? Promise.resolve(JSON.parse(part)) : (part as Blob).text().then((t) => JSON.parse(t));
};
const readImages = (form: FormData): Promise<Row[]> => Promise.all(
  form.getAll('imageFile').filter((f): f is File => typeof f !== 'string').map((file, i) => new Promise<Row>((resolve) => {
    const r = new FileReader();
    r.onload = () => resolve({ id: i + 1, name: file.name, type: file.type, picByte: String(r.result).split(',')[1] ?? '' });
    r.readAsDataURL(file);
  })));

@Injectable()
export class DemoBackendInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!environment.demo || !req.url.startsWith(API)) return next.handle(req);
    const path = decodeURIComponent(req.url.slice(API.length).split('?')[0]);
    const q = req.params;
    const db = load();
    const m = req.method;
    let x: RegExpMatchArray | null;

    const user = (id: any) => { const u = (db['users'] as Row[]).find((r) => r['id'] === idOf(id)); if (!u) return null; const { password: _p, ...pub } = u; return pub; };
    const offre = (o: Row | undefined): Row => (o ? { ...o, freelancer: user(o['freelancer']) } : (null as any));
    const projet = (p: Row | undefined): Row => (p ? { ...p, entreprise: user(p['entreprise']) } : (null as any));
    const findOffre = (id: any) => (db['offres'] as Row[]).find((o) => o['id'] === idOf(id));
    const findProjet = (id: any) => (db['projets'] as Row[]).find((p) => p['id'] === idOf(id));
    const demF = (dm: Row) => ({ ...dm, freelancer: user(dm['freelancer']), projet: projet(findProjet(dm['projet'])) });
    const demR = (dm: Row) => ({ ...dm, entreprise: user(dm['entreprise']), offre: offre(findOffre(dm['offre'])) });
    const ticket = (t: Row) => ({ ...t, createdBy: user(t['createdBy']), assignedTo: user(t['assignedTo']) });
    const page = (items: Row[]) => {
      const p = +(q.get('page') ?? 0), s = +(q.get('size') ?? 10);
      return { content: items.slice(p * s, p * s + s), totalPages: Math.max(1, Math.ceil(items.length / s)), totalElements: items.length, size: s, number: p };
    };
    const matches = (r: Row) => ['domaineExpertise', 'technologie', 'experience'].every((k) => !q.get(k) || r[k] === q.get(k))
      && (!q.get('natureTravail') || r['natureDuTravail'] === q.get('natureTravail'));
    const offres = (): Row[] => (db['offres'] as Row[]).map(offre);
    const projets = (): Row[] => (db['projets'] as Row[]).map(projet);

    // ---- auth
    if (path === '/auth/authenticate' && m === 'POST') {
      const u = (db['users'] as Row[]).find((r) => r['email'].toLowerCase() === String(req.body?.email ?? '').toLowerCase() && r['password'] === req.body?.password);
      return u ? ok({ access_token: fakeJwt(u), refresh_token: fakeJwt(u) }) : fail(403, 'Email ou mot de passe incorrect.', req.url);
    }
    if (path === '/auth/register' && m === 'POST') {
      if ((db['users'] as Row[]).some((r) => r['email'].toLowerCase() === String(req.body?.email ?? '').toLowerCase())) return fail(409, 'Cet email existe déjà.', req.url);
      const u = { ...req.body, id: db['nextId']++ };
      db['users'].push(u); save(db);
      return ok({ access_token: fakeJwt(u), refresh_token: fakeJwt(u) }, 201);
    }
    if (path === '/auth/logout') return ok(null);
    if (path === '/auth/refresh-token') return fail(401, 'Session expirée.', req.url);
    if (path === '/auth/users') return ok((db['users'] as Row[]).map((u) => user(u['id'])));
    if ((x = path.match(/^\/users\/email\/(.+)$/))) {
      const u = (db['users'] as Row[]).find((r) => r['email'].toLowerCase() === x![1].toLowerCase());
      return u ? ok(user(u['id'])) : fail(404, 'Utilisateur introuvable.', req.url);
    }

    // ---- offers and projects (lists, search, details)
    if (path === '/offer/All') return ok(offres());
    if (path === '/offer/pagination/All') return ok(page(offres()));
    if (path === '/proj/All') return ok(projets());
    if (path === '/proj/pagination/All') return ok(page(projets()));
    if (path === '/offres-et-projets') return ok(page([...offres(), ...projets()]));
    if (path === '/rechercher-offres') return ok(offres().filter((o) => matches(o)));
    if (path === '/rechercher-projets') return ok(projets().filter((p) => matches(p)));
    if ((x = path.match(/^\/(offer|proj)\/recherche\/([^/]+)\/([^/]+)$/))) {
      const list = x[1] === 'offer' ? offres() : projets();
      return ok(list.filter((r) => r['domaineExpertise'] === x![2] && r['technologie'] === x![3]));
    }
    if ((x = path.match(/^\/offer\/user\/(\d+)$/))) return ok((db['offres'] as Row[]).filter((o) => o['freelancer'] === +x![1]).map(offre));
    if ((x = path.match(/^\/proj\/user\/(\d+)$/))) return ok((db['projets'] as Row[]).filter((p) => p['entreprise'] === +x![1]).map(projet));
    if ((x = path.match(/^\/(offer|proj)\/create$/)) && m === 'POST') {
      const isOffer = x[1] === 'offer';
      const form = req.body as FormData;
      return from(Promise.all([readJsonPart(form, isOffer ? 'offre' : 'projet'), readImages(form)])).pipe(switchMap(([body, images]) => {
        const row: Row = { ...body, id: db['nextId']++, postDate: new Date().toISOString() };
        if (isOffer) { row['freelancer'] = idOf(body['freelancer']); row['productImagess'] = images.length ? images : logo('NEW', '#475569'); db['offres'].push(row); }
        else { row['entreprise'] = idOf(body['entreprise']); row['productImages'] = images.length ? images : logo('NEW', '#475569'); db['projets'].push(row); }
        save(db);
        return ok(isOffer ? offre(row) : projet(row), 201);
      }));
    }
    if ((x = path.match(/^\/(offer|proj)\/(\d+)$/))) {
      const store = x[1] === 'offer' ? 'offres' : 'projets';
      const rows = db[store] as Row[];
      const i = rows.findIndex((r) => r['id'] === +x![2]);
      if (i < 0) return fail(404, 'Introuvable.', req.url);
      const out = (r: Row) => (store === 'offres' ? offre(r) : projet(r));
      if (m === 'GET') return ok(out(rows[i]));
      if (m === 'DELETE') { rows.splice(i, 1); save(db); return ok(null, 204); }
      if (m === 'PUT') {
        const body$ = req.body instanceof FormData ? from(readJsonPart(req.body, store === 'offres' ? 'offre' : 'projet')) : of(req.body ?? {});
        return body$.pipe(switchMap((body) => { rows[i] = { ...rows[i], ...body, id: rows[i]['id'], freelancer: rows[i]['freelancer'], entreprise: rows[i]['entreprise'] }; save(db); return ok(out(rows[i])); }));
      }
    }

    // ---- requests: freelancer -> project (demandeF) and company -> offer (demandeRec)
    if (path === '/demandeF/create' && m === 'POST') {
      const dm = { id: db['nextId']++, freelancer: idOf(req.body?.freelancer), projet: idOf(req.body?.projet), date_demande: new Date().toISOString(), etatD: 'En_Cours' };
      db['demandesF'].push(dm); save(db); return ok(demF(dm), 201);
    }
    if (path === '/demandeRec/create' && m === 'POST') {
      const dm = { id: db['nextId']++, entreprise: idOf(req.body?.entreprise), offre: idOf(req.body?.offre), date_demande: new Date().toISOString(), etatD: 'En_Cours' };
      db['demandesRec'].push(dm); save(db); return ok(demR(dm), 201);
    }
    const byState = (list: Row[], st: string) => list.filter((d) => d['etatD'] === st);
    if (path === '/all') return ok((db['demandesF'] as Row[]).map(demF));
    if (path === '/demandeF/encours/All') return ok(byState(db['demandesF'], 'En_Cours').map(demF));
    if (path === '/demandeF/valider/All') return ok(byState(db['demandesF'], 'Validée').map(demF));
    if (path === '/demandeF/annuler/All') return ok(byState(db['demandesF'], 'Annulée').map(demF));
    if ((x = path.match(/^\/demandeF\/valid\/(\d+)$/))) {
      const id = +x[1];
      return ok(byState(db['demandesF'], 'Validée').filter((d) => d['freelancer'] === id || findProjet(d['projet'])?.['entreprise'] === id).map(demF));
    }
    if ((x = path.match(/^\/demandeF\/projets-realises\/(\d+)$/))) {
      return ok(byState(db['demandesF'], 'Validée').filter((d) => d['freelancer'] === +x![1]).map((d) => projet(findProjet(d['projet']))).filter(Boolean));
    }
    if (path === '/demandeRec/all') return ok((db['demandesRec'] as Row[]).map(demR));
    if (path === '/demandeRec/encours/All') return ok(byState(db['demandesRec'], 'En_Cours').map(demR));
    if (path === '/demandeRec/valider/All') return ok(byState(db['demandesRec'], 'Validée').map(demR));
    if (path === '/demandeRec/annuler/All') return ok(byState(db['demandesRec'], 'Annulée').map(demR));
    if ((x = path.match(/^\/demandeRec\/valid\/(\d+)$/))) {
      const id = +x[1];
      return ok(byState(db['demandesRec'], 'Validée').filter((d) => d['entreprise'] === id || findOffre(d['offre'])?.['freelancer'] === id).map(demR));
    }
    if ((x = path.match(/^\/(valider|annuler|validerRec|annulerRec)\/(\d+)$/)) && m === 'PUT') {
      const rec = x[1].endsWith('Rec');
      const list = db[rec ? 'demandesRec' : 'demandesF'] as Row[];
      const dm = list.find((d) => d['id'] === +x![2]);
      if (!dm) return fail(404, 'Demande introuvable.', req.url);
      dm['etatD'] = x[1].startsWith('valider') ? 'Validée' : 'Annulée'; save(db);
      return ok(rec ? demR(dm) : demF(dm));
    }
    if ((x = path.match(/^\/deleteRec\/(\d+)$/))) {
      const list = db['demandesRec'] as Row[]; const i = list.findIndex((d) => d['id'] === +x![1]);
      if (i < 0) return fail(404, 'Demande introuvable.', req.url);
      if (m === 'DELETE') { list.splice(i, 1); save(db); return ok(null, 204); }
      return ok(demR(list[i]));
    }
    if ((x = path.match(/^\/(\d+)$/))) {
      const list = db['demandesF'] as Row[]; const i = list.findIndex((d) => d['id'] === +x![1]);
      if (i < 0) return fail(404, 'Demande introuvable.', req.url);
      if (m === 'DELETE') { list.splice(i, 1); save(db); return ok(null, 204); }
      return ok(demF(list[i]));
    }

    // ---- tickets (project follow-up board)
    if ((x = path.match(/^\/tickets\/byUser\/(\d+)$/))) {
      const id = +x[1];
      return ok((db['tickets'] as Row[]).filter((t) => t['createdBy'] === id || t['assignedTo'] === id).map(ticket));
    }
    if (path === '/tickets/create' && m === 'POST') {
      const t = { ...req.body, id: db['nextId']++, createdBy: idOf(req.body?.createdBy), assignedTo: idOf(req.body?.assignedTo), status: req.body?.status ?? 'TO_DO', lastUpdated: new Date().toISOString() };
      db['tickets'].push(t); save(db); return ok(ticket(t), 201);
    }
    if ((x = path.match(/^\/tickets\/(\d+)\/update-status$/)) && m === 'PUT') {
      const t = (db['tickets'] as Row[]).find((r) => r['id'] === +x![1]);
      if (!t) return fail(404, 'Ticket introuvable.', req.url);
      const s = q.get('newStatus') ?? '';
      t['status'] = STATUS[+s] ?? (STATUS.includes(s) ? s : t['status']); t['lastUpdated'] = new Date().toISOString(); save(db);
      return ok(ticket(t));
    }
    if ((x = path.match(/^\/tickets\/(\d+)$/)) && m === 'DELETE') {
      db['tickets'] = (db['tickets'] as Row[]).filter((t) => t['id'] !== +x![1]); save(db); return ok(null, 204);
    }
    return fail(404, `Route de démo inconnue : ${m} ${path}`, req.url);
  }
}
