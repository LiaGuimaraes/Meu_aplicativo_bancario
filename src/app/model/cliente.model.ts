export interface Cliente {
  id?: number; // O '?' indica que é opcional (o backend mockado gera o ID)
  nome: string;
  sobrenome: string;
  dataNascimento: string;
  sexo: string;
  email: string;
  senha?: string; // Opcional caso você não queira trafegar a senha de volta
  perfilId?: number;

}
