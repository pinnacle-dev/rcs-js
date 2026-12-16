export const VoiceCommandAction = {
    CallAnswer: "call.answer",
    CallEnd: "call.end",
    CallTransfer: "call.transfer",
    RecordingStart: "recording.start",
    RecordingStop: "recording.stop",
    AudioPlay: "audio.play",
    AudioStop: "audio.stop",
    AudioClear: "audio.clear",
    AudioReduceNoise: "audio.reduce_noise",
    InputGet: "input.get",
    InputCancel: "input.cancel",
    DtmfSend: "dtmf.send",
    CallUpdateState: "call.update_state",
    ConferenceAddParticipant: "conference.add_participant",
    ConferenceUpdateParticipant: "conference.update_participant",
    ConferenceRemoveParticipant: "conference.remove_participant",
    ConferenceLeave: "conference.leave",
    ConferenceGet: "conference.get",
    ConferenceEnd: "conference.end",
} as const;

export type VoiceCommandAction = (typeof VoiceCommandAction)[keyof typeof VoiceCommandAction];

export const VoiceCallEndCause = {
    UserBusy: "user_busy",
    CallRejected: "call_rejected",
} as const;

export type VoiceCallEndCause = (typeof VoiceCallEndCause)[keyof typeof VoiceCallEndCause];

export const VoiceNoiseReductionEngine = {
    Default: "default",
    Krisp: "krisp",
    AiCoustics: "aicoustics",
} as const;

export type VoiceNoiseReductionEngine = (typeof VoiceNoiseReductionEngine)[keyof typeof VoiceNoiseReductionEngine];

export const VoiceNoiseReductionDirection = {
    Inbound: "inbound",
    Outbound: "outbound",
    Both: "both",
} as const;

export type VoiceNoiseReductionDirection =
    (typeof VoiceNoiseReductionDirection)[keyof typeof VoiceNoiseReductionDirection];

export const VoiceMediaTrack = {
    Inbound: "inbound",
    Outbound: "outbound",
} as const;

export type VoiceMediaTrack = (typeof VoiceMediaTrack)[keyof typeof VoiceMediaTrack];

export type VoiceCallMetadata = Record<string, string>;

export interface VoiceCallAnswerCommandParams {
    as?: string;
}

export interface VoiceCallEndCommandParams {
    cause?: VoiceCallEndCause;
}

export interface VoiceCallTransferDialParams {
    to: string;
    from?: string;
    as?: string;
    custom_headers?: Record<string, string>;
}

export interface VoiceCallTransferBridgeParams {
    /** Pinnacle call ID. Provider call-control IDs are not accepted. */
    call_id: string;
    as?: string;
}

export type VoiceCallTransferCommandParams = VoiceCallTransferDialParams | VoiceCallTransferBridgeParams;

export type VoiceAudioPlayCommandParams =
    | {
          url: string;
          loop?: number;
          overlay?: boolean;
      }
    | {
          text: string;
          voice?: string;
          language?: string;
      };

export interface VoiceAudioReduceNoiseCommandParams {
    enabled: boolean;
    engine?: VoiceNoiseReductionEngine;
    direction?: VoiceNoiseReductionDirection;
}

export type VoicePrompt =
    | {
          url: string;
      }
    | {
          text: string;
          voice?: string;
          language?: string;
      };

export interface VoiceAiExtraction {
    extract: Record<string, unknown>;
    instructions?: string;
}

export interface VoiceInputGetCommandParams {
    prompt?: VoicePrompt;
    maxDigits?: number;
    minDigits?: number;
    terminatingDigit?: string;
    validDigits?: string;
    timeoutMs?: number;
    interDigitTimeoutMs?: number;
    ai?: VoiceAiExtraction;
}

export interface VoiceDtmfSendCommandParams {
    digits: string;
    duration_ms?: number;
}

export interface VoiceCallUpdateStateCommandParams {
    metadata: VoiceCallMetadata;
}

interface VoiceConferenceParticipantOptions {
    label?: string;
    muted?: boolean;
    on_hold?: boolean;
    /** Labels or call IDs that hear this participant; everyone else doesn't. */
    whisper_to?: string[];
    end_conference_on_leave?: boolean;
    /** Defaults to this call's conference, which is created if it doesn't exist. */
    conference_id?: string;
}

export interface VoiceConferenceDialParams extends VoiceConferenceParticipantOptions {
    to: string;
    /** Defaults to your number on this call. */
    from?: string;
    announce?: VoicePrompt;
    ring_timeout_secs?: number;
    record?: boolean;
    metadata?: VoiceCallMetadata;
}

export interface VoiceConferencePullParams extends VoiceConferenceParticipantOptions {
    /** One of your other calls to bring into the conference. */
    call_id: string;
}

export type VoiceConferenceAddParticipantCommandParams = VoiceConferenceDialParams | VoiceConferencePullParams;

export interface VoiceConferenceUpdateParticipantCommandParams {
    /** A call ID, a label, or "self" for this call. */
    participant: string;
    muted?: boolean;
    on_hold?: boolean;
    whisper_to?: string[];
    label?: string;
}

export interface VoiceConferenceRemoveParticipantCommandParams {
    /** A call ID, a label, or "self" for this call. */
    participant: string;
}

export type VoiceCommandFrame =
    | {
          event: "command";
          command_id: string;
          action: "call.answer";
          params?: VoiceCallAnswerCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "call.end";
          params?: VoiceCallEndCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "call.transfer";
          params: VoiceCallTransferCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "recording.start";
          params?: undefined;
      }
    | {
          event: "command";
          command_id: string;
          action: "recording.stop";
          params?: undefined;
      }
    | {
          event: "command";
          command_id: string;
          action: "audio.play";
          params: VoiceAudioPlayCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "audio.stop";
          params?: undefined;
      }
    | {
          event: "command";
          command_id: string;
          action: "audio.clear";
          params?: undefined;
      }
    | {
          event: "command";
          command_id: string;
          action: "audio.reduce_noise";
          params: VoiceAudioReduceNoiseCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "input.get";
          params?: VoiceInputGetCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "input.cancel";
          params?: undefined;
      }
    | {
          event: "command";
          command_id: string;
          action: "dtmf.send";
          params: VoiceDtmfSendCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "call.update_state";
          params: VoiceCallUpdateStateCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "conference.add_participant";
          params: VoiceConferenceAddParticipantCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "conference.update_participant";
          params: VoiceConferenceUpdateParticipantCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "conference.remove_participant";
          params: VoiceConferenceRemoveParticipantCommandParams;
      }
    | {
          event: "command";
          command_id: string;
          action: "conference.leave" | "conference.get" | "conference.end";
          params?: undefined;
      };

export interface VoiceClientMedia {
    track?: VoiceMediaTrack;
    payload: string;
    chunk?: number;
    timestamp?: string;
}

export interface VoiceClientMediaFrame {
    event: "media";
    media: VoiceClientMedia;
}

export type VoiceClientFrame = VoiceCommandFrame | VoiceClientMediaFrame;

export interface VoiceCommandAckFrame {
    event: "ack";
    command_id: string;
    action?: VoiceCommandAction;
    status: "ok" | "error";
    message?: string;
    /** Per-command result, such as the conference from conference.get. */
    data?: Record<string, unknown>;
    sequence_number?: number;
    [key: string]: unknown;
}

/** Sent when Pinnacle rejects a frame, for example one that isn't valid JSON or doesn't match a known shape. */
export interface VoiceServerErrorFrame {
    event: "error";
    code: string;
    message: string;
    sequence_number?: number;
}

export interface VoiceConnectedFrame {
    event: "connected";
    stream_sid: string;
    call_session_id?: string;
    sequence_number?: number;
}

export interface VoiceServerEventFrame {
    event: "event";
    type: string;
    stream_sid: string;
    call_session_id?: string;
    sequence_number: number;
    payload: Record<string, unknown>;
}

export interface VoiceServerMediaFrame {
    event: "media";
    stream_sid?: string;
    call_session_id?: string;
    sequence_number?: number;
    media: VoiceClientMedia;
}

export type VoiceServerFrame =
    | VoiceConnectedFrame
    | VoiceCommandAckFrame
    | VoiceServerEventFrame
    | VoiceServerMediaFrame
    | VoiceServerErrorFrame;
