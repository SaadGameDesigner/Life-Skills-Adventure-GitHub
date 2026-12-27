import buildings from '../../backend/buildings.json';

export { buildings };
export type Building = keyof typeof buildings;
export type Profile = { player_id: number; nickname: string };
export type Result = {
  run_id: string; building_id: Building; stars: number; mistakes: number;
  completed_units: number; total_units: number; unit_type: string;
};
export type Attempt = Omit<Result, 'run_id'> & {completed_at: string};
export type Progress = {building_id: Building; best: number; attempts: number; latest: string};
type Session = {player_id: number | null; token: string};

let token = '';
async function request<T>(route: string, data?: object, owner?: number): Promise<T> {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 4000);
  try {
    const headers: Record<string,string> = {Accept: 'application/json'};
    if (owner !== undefined) headers['X-Explorer'] = String(owner);
    if (data) Object.assign(headers, {'Content-Type':'application/json','X-CSRF-Token':token});
    const response = await fetch('api/' + route + '.php', {
      method: data ? 'POST' : 'GET', headers, credentials:'same-origin', mode:'same-origin',
      cache:'no-store', signal:abort.signal, body:data ? JSON.stringify(data) : undefined,
    });
    const envelope = await response.json();
    if (!response.ok || envelope.success !== true)
      throw new Error(envelope.error?.message || 'Your adventure book is unavailable.');
    return envelope.data as T;
  } catch (error) {
    if (error instanceof SyntaxError || error instanceof TypeError || abort.signal.aborted)
      throw new Error('Your adventure book is unavailable. You can still play as Guest.');
    throw error;
  } finally { clearTimeout(timer); }
}
async function session(id?: number | null) {
  const result = await request<Session>('session', id === undefined ? undefined : {player_id:id});
  token = result.token;
  return result;
}
export const api = {
  session,
  profiles: () => request<Profile[]>('players'),
  create: (nickname:string) => request<Profile>('players',{nickname}),
  progress: (id:number) => request<Progress[]>('progress',undefined,id),
  history: (id:number) => request<Attempt[]>('history',undefined,id),
  save: (id:number, result:Result) => request<{result_id:number}>('results',result,id),
};
