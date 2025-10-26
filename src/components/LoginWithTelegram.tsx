import { useEffect, useRef, useState } from 'react';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import { api } from '../app/api';
import { useAuth } from '../auth/useAuth';

export default function LoginWithTelegram() {
  const { loginWithToken } = useAuth();
  const [deepLink, setDeepLink] = useState<string>('');
  const [oneTimeToken, setOTT] = useState<string>('');
  const [status, setStatus] = useState<'idle'|'waiting'|'success'|'expired'|'error'>('idle');
  const timerRef = useRef<number | null>(null);

  async function start() {
    setStatus('idle');
    const { data } = await api.post('/auth/telegram/start');
    setOTT(data.one_time_token);
    setDeepLink(data.deep_link);
    setStatus('waiting');
  }

  // пуллинг exchange
  useEffect(() => {
    if (status !== 'waiting' || !oneTimeToken) return;
    const started = Date.now();
    timerRef.current = window.setInterval(async () => {
      try {
        const { data } = await api.post('/auth/telegram/exchange', { one_time_token: oneTimeToken });
        if (data?.access_token) {
          await loginWithToken(data.access_token);
          setStatus('success');
          if (timerRef.current) window.clearInterval(timerRef.current);
        }
      } catch (e: any) {
        // 400 until consumed, 404, etc — ждем
      } finally {
        // таймаут ~120 сек
        if (Date.now() - started > 120_000) {
          setStatus('expired');
          if (timerRef.current) window.clearInterval(timerRef.current);
        }
      }
    }, 1500);
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
  }, [status, oneTimeToken, loginWithToken]);

  useEffect(() => { start(); }, []);

  return (
    <Paper sx={{ p: 4, width: 380, display: 'grid', gap: 2 }}>
      <Stack gap={1}>
        <Typography variant="h6">Вход через Telegram</Typography>
        <Typography variant="body2">
          1) Нажмите “Открыть бота” и отправьте команду <b>/login</b><br/>
          2) Вернитесь на сайт — вход завершится автоматически.
        </Typography>
      </Stack>

      {deepLink && (
        <Stack direction="row" gap={1}>
          <Button fullWidth variant="contained" endIcon={<OpenInNewIcon />} href={deepLink} target="_blank" rel="noreferrer">
            Открыть бота
          </Button>
          <Button variant="outlined" endIcon={<QrCode2Icon />} onClick={() => window.open(deepLink, '_blank')}>
            QR
          </Button>
        </Stack>
      )}

      <Box sx={{ fontFamily: 'monospace', bgcolor: 'action.hover', p: 1.5, borderRadius: 1 }}>
        {oneTimeToken ? `Код сессии: ${oneTimeToken}` : 'Генерируем токен...'}
      </Box>

      <Typography color="text.secondary" variant="body2">
        Статус: {status === 'idle' && 'ожидание'}
        {status === 'waiting' && 'ожидаем подтверждение в Telegram…'}
        {status === 'success' && 'успешно!'}
        {status === 'expired' && 'время истекло, обновите страницу'}
        {status === 'error' && 'ошибка, попробуйте снова'}
      </Typography>

      <Stack direction="row" justifyContent="flex-end">
        <Button onClick={start}>Сгенерировать заново</Button>
      </Stack>
    </Paper>
  );
}
