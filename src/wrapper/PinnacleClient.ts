import { PinnacleClient as FernClient } from "../Client.js";
import { EnhancedTools } from "./tools/Client.js";
import { EnhancedMessages } from "./messages/Client.js";
import { EnhancedVoice } from "./voice/Client.js";

export class PinnacleClient extends FernClient {
    protected _tools: EnhancedTools | undefined;
    protected _messages: EnhancedMessages | undefined;
    protected _voice: EnhancedVoice | undefined;

    public get tools(): EnhancedTools {
        return (this._tools ??= new EnhancedTools(this._options));
    }

    public get messages(): EnhancedMessages {
        return (this._messages ??= new EnhancedMessages(this._options));
    }

    public get voice(): EnhancedVoice {
        return (this._voice ??= new EnhancedVoice(this._options));
    }
}
