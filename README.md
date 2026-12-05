# Inaude Jr. 60

Landing e álbum colaborativo para celebrar os 60 anos de Inaude Jr.

## Desenvolvimento

```sh
npm install
npm run dev
```

## Configurar o álbum compartilhado

O envio e a galeria usam o Supabase Storage. Sem essa configuração, a página não envia arquivos. O carrossel principal mostra fotos ilustrativas, identificadas como prévia; a galeria não apresenta imagens de exemplo como se fossem lembranças reais.

1. Crie um projeto no Supabase.
2. No SQL Editor do projeto, execute [`supabase/setup.sql`](./supabase/setup.sql). Ele cria o bucket público `inaude-album`, limita cada arquivo a 50 MB e permite listar e enviar arquivos sem conta. Se o bucket já estiver configurado, execute o SQL novamente para aplicar os limites e formatos aceitos.
3. Copie `.env.example` para `.env.local` e informe a URL do projeto e a chave publicável/anon do Supabase:

   ```dotenv
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
   ```

4. Reinicie o servidor Vite.

O envio aceita até 10 arquivos por vez: JPG, PNG, WebP, GIF, HEIC/HEIF, MP4, MOV e WebM. Cada foto pode ter até 20 MB e cada vídeo até 50 MB. Para ajudar a manter o álbum leve, a interface recomenda vídeos de até 30 segundos; essa duração é uma sugestão, não uma restrição automática. Os arquivos são enviados um por vez para limitar a carga simultânea no celular e na rede. Arquivos acima de 6 MB usam envio retomável TUS, com tentativas automáticas para lidar melhor com oscilações na rede móvel. Em celulares, o seletor de fotos e vídeos abre a galeria do dispositivo; não força a abertura da câmera. Após o envio, as lembranças aparecem no carrossel da página inicial e na galeria do álbum. Ao voltar do envio, o carrossel começa pelas lembranças recém-enviadas e depois segue o ciclo contínuo do álbum; quando um vídeo termina, ele fecha sozinho e o carrossel continua do ponto em que parou. Os nomes informados aparecem no álbum. Como o álbum é público e o envio não exige conta, qualquer pessoa com acesso ao site pode ver e enviar lembranças; não coloque uma chave `service_role` no frontend. A tela pede confirmação de autorização antes de enviar.

## Moderação privada do álbum

O painel `/admin.html` exige uma conta de autenticação do Supabase e políticas de Storage que autorizam listar, baixar e excluir arquivos apenas para usuários explicitamente cadastrados como moderadores. A URL não é secreta nem substitui essas políticas. Convidados continuam podendo listar e enviar pelo fluxo público, mas não podem usar esse painel para moderar.

Para configurar a conta administradora:

1. No dashboard do Supabase, crie uma única conta em **Authentication → Users**, com o e-mail que você usará para moderar. Não compartilhe a senha e não habilite o cadastro público de usuários.
2. No **SQL Editor**, execute [`supabase/admin.sql`](./supabase/admin.sql).
3. No SQL Editor, substitua o e-mail abaixo pelo mesmo usado na conta criada e execute a consulta. Ela não concede acesso a outros usuários:

   ```sql
   insert into private.album_admins (user_id)
   select id
   from auth.users
   where lower(email) = lower('seu-email@exemplo.com')
   on conflict (user_id) do nothing;
   ```

4. Confira que somente sua conta está autorizada:

   ```sql
   select users.email
   from private.album_admins as admins
   join auth.users as users on users.id = admins.user_id;
   ```

5. Em **Authentication → URL Configuration**, configure o Site URL e a Redirect URL permitida como `https://niver-inaude.netlify.app/admin.html`, para que os convites retornem ao painel.
6. Em **Authentication → Users**, envie o convite ou a confirmação para essa conta. Ao abrir o link no e-mail, o painel permite criar uma senha privada de pelo menos 12 caracteres. A senha é enviada diretamente ao Supabase e não é armazenada pelo site. Depois, entre em `https://niver-inaude.netlify.app/admin.html` com seu e-mail e a senha escolhida.

A remoção apaga permanentemente o arquivo do Storage. O carrossel público detecta a mudança na próxima atualização automática. Nunca exponha uma chave `service_role` no site ou no Netlify.

## Publicar no Netlify

O `netlify.toml` publica a pasta `dist` e executa `npm run build`. O build gera as páginas (`index.html`, `upload.html`, `galeria.html` e `admin.html`); não há reescrita geral para a página inicial, para que os endereços das páginas estáticas funcionem diretamente.

O `netlify.toml` configura a URL do projeto e a chave publicável/anon do Supabase para o build hospedado, sem depender do `.env.local` da máquina. Essas credenciais públicas são incorporadas ao frontend; nunca use nem publique uma chave `service_role`. Se definir variáveis de ambiente no painel do Netlify, elas podem substituir os valores do arquivo.

## Build de produção

```sh
npm run build
npm run preview
```
