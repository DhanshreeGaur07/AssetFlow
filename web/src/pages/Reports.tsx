215
216
217
218
219
220
221
222
223
224
225
226
227
228
229
230
231
232
233
234
235
236
237
238
239
240
241
242
243
244
245
246
247
248
249
250
251
252
253
254
255
256
257
258
259
260
261
262
263
264
265
266
267
268
269
270
271
272
273
274
275
276
277
278
279
280
281
282
283
import {
              <p className="text-xs text-warning">4 assets unused for 60+ days — consider redeployment</p>
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Due / Nearing Retirement */}
        <Card className="border-0 shadow-sm ring-1 ring-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
                <Wrench className="h-4 w-4 text-destructive" />
              </div>
              <CardTitle className="text-base">Due for Maintenance</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {maintenanceDueAssets.map((asset) => (
              <div key={asset.tag} className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-primary">{asset.tag}</span>
                  <Badge
                    variant="outline"
                    className={cn(
                      asset.daysUntilDue <= 7 && "border-destructive/30 text-destructive",
                      asset.daysUntilDue > 7 && asset.daysUntilDue <= 20 && "border-warning/30 text-warning",
                      asset.daysUntilDue > 20 && "border-muted-foreground/30 text-muted-foreground"
                    )}
                  >
                    {asset.daysUntilDue}d
                  </Badge>
                </div>
                <p className="text-sm font-medium mt-1 truncate">{asset.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <Zap className="h-3 w-3" />
                  {asset.reason}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Total Assets", value: "204", icon: BarChart3, color: "text-primary bg-primary/10" },
          { label: "Avg Utilization", value: "76%", icon: TrendingUp, color: "text-success bg-success/10" },
          { label: "Pending Maintenance", value: "6", icon: Wrench, color: "text-warning bg-warning/10" },
          { label: "Overdue Returns", value: "3", icon: AlertCircle, color: "text-destructive bg-destructive/10" },
        ].map((stat) => (
          <Card key={stat.label} className="border-0 shadow-sm ring-1 ring-border">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Reports;
