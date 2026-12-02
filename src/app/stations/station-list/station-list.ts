import { Component } from '@angular/core';
import { HookLog } from '../hook-log/hook-log';

@Component({
  imports: [HookLog],
  selector: 'app-station-list',
  styleUrl: './station-list.scss',
  templateUrl: './station-list.html',
})
export class StationList {}
