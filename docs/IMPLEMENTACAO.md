# Família Segura — desenvolvimento fora do Lovable

Base importada do projeto Lovable 4774dc15-8df5-42d1-8eab-90fe297b9592,
commit 300b27344cdfc0ba755a5a83b1cf253fac6b9caf. Nenhuma geração paga do
Lovable é necessária para instalar, testar ou alterar este código.

## Primeira entrega de código

- Catálogo de compras pesquisável e agrupado, com escolha explícita de itens.
- Uma variante por grupo na primeira versão (ex.: tipo de leite), evitando duplicação.
- Quantidades ajustáveis; saldo opcional; compra e uso confirmados manualmente.
- Itens próprios, texto de lista/categoria para copiar no WhatsApp e alternativa manual
  quando o navegador bloquear a área de transferência.
- Cadastro sem validade ou lote obrigatório; inventário anterior preservado separadamente.
- Preferências locais e migração do envelope 1 para 2 com cópia anterior.
- Falha de gravação não é apresentada como alteração salva.

Quantidades alimentares são estimativas editoriais em revisão; não há validação de
completude nutricional. Animais e itens sem base definida exigem quantidade confirmada.
As referências de água e sabão estão identificadas no catálogo; valores editoriais não
são cotas oficiais. Não há links comerciais em alimentos ou medicamentos.

## Executar

Requer Node 24 e npm. Usar `npm ci`, `npm run dev`, `npm run typecheck`,
`npm test` e `npm run build`. O lockfile npm fixa as dependências para reprodução.
O bun.lock original foi preservado como histórico de importação; o fluxo de CI usa npm.

## Limites reais

Esta é a versão web, não uma atualização automática do APK Android existente.
Dados ficam no navegador e não migram automaticamente do domínio Lovable para outro
domínio. Exportar no aplicativo antigo e importar no novo antes de trocar de endereço.
Exportações da versão 2 exigem este código ou versão compatível; o app antigo pode
rejeitá-las. Dados anteriores foram mantidos e não associados silenciosamente ao catálogo,
para evitar combinar produtos ou unidades incorretos.

Ainda não há: autenticação, quatro contas residenciais conectadas, recuperação em nuvem,
chat remoto, fornecedores de mapas autorizados ou pacotes regionais offline.
Registrar essas funções como concluídas somente depois de implementação e testes.
O cache de aplicação deve ser homologado no endereço de produção; prévia e dev não
registram service worker. A presença de código PWA não comprova reabertura sem rede.

## Verificação

Testes incluem seleção, cálculo, alternativas, texto sem dados privados, falta limitada a
zero, pendências, migração e corrupção de dados, uso da interface e falha de salvamento.
Os testes de interface usam JSDOM; não são homologação visual em aparelho Android/iOS.

## Ajustes do cadastro — 13/11/2026

M01 solicita apenas faixa etária; ao editar um registro antigo, deriva a faixa da data
anterior e passa a guardar somente a faixa. Sangue é opcional; uma escolha sem confirmação
é salva como Não sei, com aviso visível. Documento de origem textual é opcional.
Foto reduzida localmente (máximo 640 px e 400 mil caracteres), sinais corporais e notas
são preservados no backup. Vínculo, responsável e contato são editados em M04.
Teste real de navegador cobriu cadastro da segunda pessoa e avanço após selecionar sangue.
Testes automatizados cobrem também confirmação, registro antigo e foto em exportação.

## Terceiro cadastro e posição do botão — 13/11/2026

Adicionar pessoa aparece depois de todos os cartões. Navegação entre etapas não é
bloqueada por medidas opcionais; erros continuam validados ao salvar, com retorno
à etapa e indicação do campo. Título da etapa recebe foco e rolagem automática.
Teste real de navegador salvou a terceira pessoa após selecionar AB/Rh negativo
sem confirmação (persistido como Não sei). 31 testes automatizados passaram.
A causa exata no aparelho do usuário não foi reproduzida; foram removidas as
barreiras opcionais e verificado o fluxo completo com duas pessoas já salvas.

## Navegação sequencial — 13/11/2026

Rodapé de cada módulo oferece link direto ao seguinte, na ordem M01–M10.
No M10, retorna ao painel. O atalho não salva formulários automaticamente;
o aviso pede salvar as alterações antes de avançar.

Foto opcional também no cadastro de animais, com redução local, substituição e remoção.
A imagem aparece no cartão do pet e acompanha exportação e backup manual.

Localização da moradia é obtida sob toque e permissão, sem rastreamento contínuo.
Consulta reversa pontual ao Nominatim público para esta prévia privada de baixo uso,
com atribuição, aviso prévio do destino, sem credenciais e sem nomes dos moradores.
Antes de escalar, substituir por provedor contratado ou instância própria, com controle
global de taxa/cache. Internet é necessária para o nome da rua; GPS pode retornar
coordenadas sem rede. Permissão negada, timeout e falha do serviço mantêm entrada manual.

## Moradia — salvamento e gráfico

Salvamento automático após pausa de 450 ms e ao sair do campo; mantém botão manual
e informa sucesso/falha na própria tela. Falha de armazenamento não descarta formulário
nem é apresentada como gravação concluída. Gráfico resume nove perguntas em riscos
informados, não observados e pendentes, sem inferir classificação técnica de segurança.
35 testes passaram; teste real de navegador confirmou endereço e resposta após recarga
e navegação direta de Moradia para Rede. Localização automática foi testada com
permissão e serviço simulados, sem obter localização real do usuário.

Identificação dos animais: foto, cor(es), tipo de pelagem/cobertura e sinais particulares
no cadastro e no cartão. Campos opcionais; registros antigos mantidos, sem exigir
novo preenchimento. Dados acompanham o mesmo armazenamento e backup do cadastro.

Cadastro em sequência: Salvar e adicionar outra pessoa/pet persiste o atual e abre
um formulário vazio com novo ID. Em falha de gravação, mantém o formulário anterior.
O botão Salvar normal continua voltando à lista.

## Revisão de rede, compras e saúde — 15/11/2026

- Rede: telefones pessoais opcionais no M04, telefone com DDD obrigatório no contato,
  endereço/referência, ID da conta de destino com formato validado. ID próprio é derivado
  no servidor da identidade autenticada, estável por conta, sem revelar o ID de autenticação.
  Não é segredo, convite, chave de acesso, vínculo aceito nem permissão de compartilhar dados.
- Ligar usa tel:. SMS usa sms: com texto preparado e confirmação no aplicativo do celular,
  inclusive no diálogo de check-in/SOS. Não foram enviados SMS nem feitas ligações em testes.
  Envio automático precisa de provedor, credenciais, orçamento e destinatários consentidos.
  Vinculação real entre residências continua pendente; informar um ID não cria uma rede.
- Compras: IDs e unidades canônicas antigos preservados. Feijão pronto junto às leguminosas,
  separado por formato (seco/pronto); atum, sardinha, carne e vegetais identificados por embalagem.
  Peso drenado/útil por embalagem editável para estimar número de latas; não se afirma peso
  universal da lata. Leite condensado opcional, sem equivalência a leite ou fórmula infantil.
- Arroz e macarrão compartilham estimativa de 150 g secos/pessoa/dia como acompanhamento.
  Café da manhã compartilha 50 g entre cereal e biscoito. Leguminosas secas usam referência
  de 60 g, prontas 180 g (adaptação editorial de rendimento), divididas se ambas selecionadas.
  Estes parâmetros NÃO garantem dieta completa/calorias, não são plano nutricional individual.
  Metas manuais e estoques antigos nunca são convertidos silenciosamente ou substituídos.
- Campo de quantidade aceita 1 kg, 500 g, 1 L, 250 mL e embalagens com peso definido;
  1 sem sufixo usa kg para massa e L para volume, com aviso visível. Não converte kg em L.
- PDF gerado localmente a partir do mesmo texto da cópia, paginado, sem dados pessoais.
- Saúde: guia educativo para discutir antitérmico, SRO, tratamentos existentes e materiais,
  com fontes do Ministério da Saúde e alertas. Não prescreve doses, não indica antibiótico
  automático, não extrapola doses humanas a animais e não calcula medicamento por moradores.
- Fontes: CDC (água), UNHCR (higiene), WFP Pocketbook 2002 (exemplos humanitários por grupos),
  Ministério da Saúde (DDA e dengue). Não há tabela oficial universal para todas as marcas,
  idades, alimentos, produtos de higiene, limpeza e animais. Demais valores são editoriais.
  As fontes são referências consultáveis, não atualização automática de consumo pela internet.

Validação: 43 testes iniciais passaram, incluindo unidades incompatíveis, estoque/manual,
porções compartilhadas, PDF multipágina, DDD/ID e SMS preparado sem envio. Navegador real:
4 pessoas/7 dias, arroz+macarrão 2,1 kg cada; estoque 1 kg reduziu massa a comprar a 1,1 kg;
lista copiada e PDF baixado; contato fictício salvo com telefone e atalhos tel/sms;
guia de saúde exibido e copiado. Identidade da conta em produção ainda requer sessão
real autenticada; não foi alegada vinculação entre contas nem entrega de mensagens.

## Preferências e kit ampliado — 15/11/2026

Desmarcado significa não incluir na compra; não cria pendência, não aparece em PDF
ou cópia e não é selecionado por uma atualização do catálogo. Marcar um produto não
mais desmarca os demais. A regra inicial de uma variante por grupo está substituída
por seleção independente e divisão da porção padrão entre as opções marcadas.
Estoques e metas manuais são preservados mesmo ao desmarcar/remarcar.

Ampliadas proteínas enlatadas (frango, salmão, cavalinha, salsicha, presunto, patês),
secas/desidratadas e vegetais, com notas sobre rótulo, conservação e preparo. Produtos
com rendimento variável (charque, bacalhau, liofilizados, ovo em pó) exigem confirmação
de quantidade. Não são declarados equivalentes nutricionais. Proteínas com estimativa
compartilham sua porção editorial para evitar multiplicar a reserva por variedade.

Adicionadas utilidades e roupas; preservados IDs/unidades dos itens existentes.
Fósforos, velas, isqueiro, acendedor piezoelétrico, utensílios, papel-toalha, filme,
sacolas, pasta impermeável, mapa impresso, roupas, calçados, agasalho, álcool em gel,
repelente e protetor solar disponíveis como opções desmarcadas inicialmente.
As quantidades iniciais de utilidades são editoriais/editáveis, não cotas oficiais.
Documentos, fotos, receitas, remédios prescritos, dinheiro, chaves e óculos são
lembretes para separar itens pessoais, sem gerar compra automática.

Conferência com Defesa Civil PR (Kit de Emergência pessoal), Defesa Civil SC
(Plano Emergencial Familiar) e nota MIDR de 07/11/2026. As listas são orientações
preventivas para adaptar às necessidades; não há compra obrigatória ou alegação de
alerta extraordinário. Fósforos/velas constam em fontes estaduais; isqueiro e acendedor
são complementos opcionais. Lanterna preferível à chama; observações de fogo/gás e
armazenamento longe de crianças acompanham os itens de ignição.
