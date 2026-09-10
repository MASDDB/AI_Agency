import { useEffect } from 'react';

const WIDGET_ID = 'widget-1788797664117-m87m0wlcz';

export default function VotelSharonWidget() {
  useEffect(() => {
    const widgetWindow = window as typeof window & {
      VotelWidget?: { config?: Record<string, unknown> };
    };

    widgetWindow.VotelWidget = widgetWindow.VotelWidget || {};
    widgetWindow.VotelWidget.config = {
      id: WIDGET_ID,
      name: 'Widget 1',
      theme: 'light',
      enabled: true,
      metadata: {},
      position: 'bottom-right',
      fontSize: 14,
      agentName: 'Sharon',
      chatWidth: 'normal',
      textColor: '#0d0d0d',
      buttonText: 'Chat with us',
      fontFamily: 'system',
      widgetMode: 'chat-voice',
      companyName: 'Lillian Management LLC',
      customCSS: '',
      snapPadding: 0,
      primaryColor: '#ffffff',
      targetDivId: '',
      mountStrategy: 'append',
      snapToScreen: false,
      placeholderText: "Let's Talk",
      labelFontWeight: 600,
      shortcutMessages: [],
      customFontFamily: '',
      customJavaScript: '',
      gradientEndColor: '#23489f',
      gradientStartColor: '#b5b6ba',
      allowTranscriptToggle: true,
      enableVisitorIdentity: true,
      agentId: 'fbbf4e03-1d8e-4357-a546-0a5b3d026968',
      apiUrl: 'https://app.votel.ai',
      stid: '5273dd74-7afd-478a-a014-be4145c706c5',
    };

    const existingScript = document.querySelector(`script[data-votel-widget="${WIDGET_ID}"]`);
    if (existingScript) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://app.votel.ai/widget/embed.js?id=${WIDGET_ID}`;
    script.dataset.votelWidget = WIDGET_ID;
    document.body.appendChild(script);
  }, []);

  return null;
}
