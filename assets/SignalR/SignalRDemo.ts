import { _decorator, Component } from 'cc';
import { DEV } from 'cc/env';
import Request, { Method } from '../RequestTool/Request';
import SignalR from './SignalR';
const { ccclass, property } = _decorator;

@ccclass('SignalRDemo')
export class SignalRDemo extends Component {
    @property
    id: string = '';
    async start() {
        const playerID = this.id;
        const isLocal = DEV ? 'http://localhost:8161' : '';
        let getToken = await new Request()
            .setMethod(Method.GET)
            .fetchData(`${isLocal}/api/Player/GetPlayerToken/${playerID}`);
        let body = { PlatformId: null };
        let Domain = await new Request()
            .setMethod(Method.POST)
            .setBody(JSON.stringify(body))
            //@ts-ignore
            .setToken(getToken.Data.Token)
            .fetchData(`${isLocal}/api/DomainGroup/GetHubDomain`, (e, g, f) => {
                console.log(e);
            });
        //@ts-ignore
        SignalR.init(Domain.Data, getToken.Data.Token);
    }

    update(deltaTime: number) {

    }
}


