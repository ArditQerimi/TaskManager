import {useState, useCallback} from 'react';
import {DialogButton} from '../components/Dialog';

interface DialogConfig {
  title: string;
  message?: string;
  icon?: string;
  iconColor?: string;
  buttons: DialogButton[];
}

export const useDialog = () => {
  const [visible, setVisible] = useState(false);
  const [config, setConfig] = useState<DialogConfig>({
    title: '',
    buttons: [],
  });

  const show = useCallback((cfg: DialogConfig) => {
    setConfig(cfg);
    setVisible(true);
  }, []);

  const hide = useCallback(() => setVisible(false), []);

  const confirm = useCallback(
    (
      title: string,
      message: string,
      onConfirm: () => void,
      options?: {icon?: string; iconColor?: string; confirmLabel?: string; destructive?: boolean},
    ) => {
      show({
        title,
        message,
        icon: options?.icon,
        iconColor: options?.iconColor,
        buttons: [
          {label: 'Cancel', style: 'cancel', onPress: hide},
          {
            label: options?.confirmLabel ?? 'Confirm',
            style: options?.destructive ? 'destructive' : 'default',
            onPress: () => { hide(); onConfirm(); },
          },
        ],
      });
    },
    [show, hide],
  );

  const alert = useCallback(
    (title: string, message?: string, icon?: string, iconColor?: string) => {
      show({
        title,
        message,
        icon,
        iconColor,
        buttons: [{label: 'OK', style: 'default', onPress: hide}],
      });
    },
    [show, hide],
  );

  return {visible, config, show, hide, confirm, alert};
};
