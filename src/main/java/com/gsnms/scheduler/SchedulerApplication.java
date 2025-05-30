package com.gsnms.scheduler;

import com.gsnms.scheduler.service.AdvancePacketBrokerService;
import org.apache.http.config.RegistryBuilder;
import org.apache.http.conn.socket.ConnectionSocketFactory;
import org.apache.http.conn.socket.PlainConnectionSocketFactory;
import org.apache.http.conn.ssl.NoopHostnameVerifier;
import org.apache.http.conn.ssl.SSLConnectionSocketFactory;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.impl.conn.PoolingHttpClientConnectionManager;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.web.client.RestTemplate;

import javax.net.ssl.SSLContext;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;
import java.security.KeyManagementException;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.security.cert.X509Certificate;
import java.util.concurrent.TimeUnit;


@SpringBootApplication
@EnableScheduling
@EnableAsync
public class SchedulerApplication {
	public static final Logger LOGGER = LoggerFactory.getLogger(SchedulerApplication.class);

	public static void main(String[] args) {
		SpringApplication.run(SchedulerApplication.class, args);
	}

	@Bean
	public RestTemplate restTemplate(RestTemplateBuilder builder) throws NoSuchAlgorithmException, KeyManagementException {
		// SSL Configuration - Trust all certificates
		TrustManager[] trustAllCerts = new TrustManager[]{
				new X509TrustManager() {
					public X509Certificate[] getAcceptedIssuers() {
						return new X509Certificate[0];
					}

					public void checkClientTrusted(X509Certificate[] certs, String authType) {
					}

					public void checkServerTrusted(X509Certificate[] certs, String authType) {
					}
				}
		};

		SSLContext sslContext = SSLContext.getInstance("SSL");
		sslContext.init(null, trustAllCerts, new SecureRandom());

		//CREATE SSL CONNECTION SOCKET FACTORY WITH CUSTOM SSL CONTEXT
		SSLConnectionSocketFactory sslSocketFactory = new SSLConnectionSocketFactory(
				sslContext,
				new String[]{"TLSv1.2", "TLSv1.3"},     // Support modern TLS versions
				null,                                    // Use default cipher suites
				NoopHostnameVerifier.INSTANCE           // Trust all hostnames
		);

		//CONFIGURE PROPER CONNECTION POOL WITH SSL
		PoolingHttpClientConnectionManager connectionManager = new PoolingHttpClientConnectionManager(
				RegistryBuilder.<ConnectionSocketFactory>create()
						.register("http", PlainConnectionSocketFactory.getSocketFactory())
						.register("https", sslSocketFactory)  // Use our custom SSL factory
						.build()
		);

		connectionManager.setMaxTotal(100);              // Total connections across all routes
		connectionManager.setDefaultMaxPerRoute(20);     // Max connections per device
		connectionManager.setValidateAfterInactivity(30000); // Validate connections after 30s idle

		CloseableHttpClient httpClient = HttpClients.custom()
				.setSSLContext(sslContext)               // Set SSL context
				.setSSLSocketFactory(sslSocketFactory)   // Set SSL socket factory
				.setSSLHostnameVerifier(NoopHostnameVerifier.INSTANCE) // Trust all hostnames
				.setConnectionManager(connectionManager) // Use our custom pool
				.setConnectionTimeToLive(60, TimeUnit.SECONDS) // Close connections after 60s
				.evictExpiredConnections()               // Auto-cleanup expired connections
				.evictIdleConnections(30, TimeUnit.SECONDS) // Cleanup idle connections after 30s
				.build();

		HttpComponentsClientHttpRequestFactory customRequestFactory = new HttpComponentsClientHttpRequestFactory();
		customRequestFactory.setHttpClient(httpClient);

		// Keep your existing timeouts
		customRequestFactory.setConnectTimeout(10000);           // 10 seconds to connect
		customRequestFactory.setReadTimeout(30000);              // 30 seconds to read response
		customRequestFactory.setConnectionRequestTimeout(5000);  // 5 seconds to get connection from pool

		return builder.requestFactory(() -> customRequestFactory).build();
	}

	@Bean
	public TaskScheduler taskScheduler() {
		ThreadPoolTaskScheduler scheduler = new ThreadPoolTaskScheduler();
		scheduler.setPoolSize(10);                               // Increase pool size from default 1
		scheduler.setThreadNamePrefix("scheduler-");             // Better thread naming
		scheduler.setWaitForTasksToCompleteOnShutdown(true);
		scheduler.setAwaitTerminationSeconds(60);

		// This prevents thread death from exceptions
		scheduler.setErrorHandler(throwable -> {
			LOGGER.error(" Scheduled task error: " + throwable.getMessage());
			throwable.printStackTrace();
			// Log the error but don't kill the scheduler thread
		});

		scheduler.initialize();
		return scheduler;
	}

}
