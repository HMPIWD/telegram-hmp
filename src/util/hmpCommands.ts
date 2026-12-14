const CUSTOM_CMDS_KEY = 'hmp_custom_commands';

function loadCustomCommands(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_CMDS_KEY) || '{}') as Record<string, string>;
  } catch {
    return {};
  }
}

function saveCustomCommands(cmds: Record<string, string>) {
  try {
    localStorage.setItem(CUSTOM_CMDS_KEY, JSON.stringify(cmds));
  } catch {}
}

// Безопасный математический парсер без eval()
function evalSafeMath(expr: string): number {
  const tokens = expr.replace(/\s+/g, '').match(/(\d+(?:\.\d+)?|\*\*|[+\-*/()%])/g);
  if (!tokens || tokens.join('') !== expr.replace(/\s+/g, '')) {
    throw new Error('Invalid math expression');
  }
  let pos = 0;

  function parseExpr(): number {
    let val = parseTerm();
    while (tokens![pos] === '+' || tokens![pos] === '-') {
      const op = tokens![pos++];
      const right = parseTerm();
      val = op === '+' ? val + right : val - right;
    }
    return val;
  }

  function parseTerm(): number {
    let val = parsePower();
    while (tokens![pos] === '*' || tokens![pos] === '/' || tokens![pos] === '%') {
      const op = tokens![pos++];
      const right = parsePower();
      if (op === '*') val *= right;
      else if (op === '/') val /= right;
      else val %= right;
    }
    return val;
  }

  function parsePower(): number {
    const base = parseFactor();
    if (tokens![pos] === '**') {
      pos++;
      return base ** parsePower();
    }
    return base;
  }

  function parseFactor(): number {
    const tok = tokens![pos++];
    if (tok === '-') return -parseFactor();
    if (tok === '+') return parseFactor();
    if (tok === '(') {
      const val = parseExpr();
      if (tokens![pos++] !== ')') throw new Error('Mismatched parens');
      return val;
    }
    const num = Number(tok);
    if (Number.isNaN(num)) throw new Error('Expected number');
    return num;
  }

  const res = parseExpr();
  if (pos !== tokens.length || !Number.isFinite(res)) {
    throw new Error('Syntax error');
  }
  return Number(res.toFixed(6));
}

export type HmpCommandResult =
  | { handledLocally: true; notice: string }
  | { handledLocally: false; text: string };

export function processHmpCommand(rawText: string): HmpCommandResult | undefined {
  const trimmed = rawText.trim();
  if (!trimmed.startsWith('.')) return undefined;

  const spaceIdx = trimmed.indexOf(' ');
  const cmd = (spaceIdx === -1 ? trimmed : trimmed.slice(0, spaceIdx)).toLowerCase();
  const arg = spaceIdx === -1 ? '' : trimmed.slice(spaceIdx + 1).trim();

  if (cmd === '.shrug') {
    return { handledLocally: false, text: arg ? `${arg} ¯\\_(ツ)_/¯` : '¯\\_(ツ)_/¯' };
  }
  if (cmd === '.lenny') {
    return { handledLocally: false, text: arg ? `${arg} ( ͡° ͜ʖ ͡°)` : '( ͡° ͜ʖ ͡°)' };
  }
  if (cmd === '.tableflip') {
    return { handledLocally: false, text: arg ? `${arg} (╯°□°)╯︵ ┻━┻` : '(╯°□°)╯︵ ┻━┻' };
  }
  if (cmd === '.unflip') {
    return { handledLocally: false, text: arg ? `${arg} ┬─┬ノ( º _ ºノ)` : '┬─┬ノ( º _ ºノ)' };
  }
  if (cmd === '.mock' && arg) {
    const mocked = arg
      .split('')
      .map((ch, i) => (i % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase()))
      .join('');
    return { handledLocally: false, text: mocked };
  }
  if (cmd === '.reverse' && arg) {
    return { handledLocally: false, text: [...arg].reverse().join('') };
  }
  if (cmd === '.calc' && arg) {
    try {
      const result = evalSafeMath(arg);
      return { handledLocally: false, text: `${arg} = ${result}` };
    } catch {
      return { handledLocally: true, notice: `Ошибка формулы: ${arg}` };
    }
  }
  if (cmd === '.addcmd' && arg) {
    const subSpace = arg.indexOf(' ');
    if (subSpace === -1) {
      return { handledLocally: true, notice: 'Формат: .addcmd .имя текст' };
    }
    const name = arg.slice(0, subSpace).toLowerCase();
    const value = arg.slice(subSpace + 1).trim();
    if (!name.startsWith('.') || !value) {
      return { handledLocally: true, notice: 'Имя команды должно начинаться с точки: .addcmd .hi Привет' };
    }
    const custom = loadCustomCommands();
    custom[name] = value;
    saveCustomCommands(custom);
    return { handledLocally: true, notice: `Команда ${name} сохранена` };
  }
  if (cmd === '.delcmd' && arg) {
    const name = arg.split(/\s+/)[0].toLowerCase();
    const custom = loadCustomCommands();
    if (!custom[name]) {
      return { handledLocally: true, notice: `Команда ${name} не найдена` };
    }
    delete custom[name];
    saveCustomCommands(custom);
    return { handledLocally: true, notice: `Команда ${name} удалена` };
  }
  if (cmd === '.cmds') {
    const customNames = Object.keys(loadCustomCommands()).join(', ');
    const list = `.shrug, .lenny, .tableflip, .unflip, .calc, .mock, .reverse, .addcmd, .delcmd${
      customNames ? ` | Свои: ${customNames}` : ''
    }`;
    return { handledLocally: true, notice: list };
  }

  const custom = loadCustomCommands();
  if (custom[cmd]) {
    return { handledLocally: false, text: arg ? `${custom[cmd]} ${arg}` : custom[cmd] };
  }

  return undefined;
}